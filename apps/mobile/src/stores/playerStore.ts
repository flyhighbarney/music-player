import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { createStorage } from '../services/storage';

export interface Track {
  id: string;
  title: string;
  artist: string;
  album?: string;
  artwork: string;
  duration: number;
  url?: string;
}

interface PlayerState {
  currentTrack: Track | null;
  queue: Track[];
  isPlaying: boolean;
  progress: number;
  shuffle: boolean;
  repeat: 'off' | 'one' | 'all';
  favoriteTrackIds: string[];
  recentTracks: Track[];
  setTrack: (track: Track) => void;
  setQueue: (tracks: Track[]) => void;
  playTrack: (track: Track, tracks?: Track[]) => void;
  togglePlay: () => void;
  setProgress: (p: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  next: () => void;
  prev: () => void;
  toggleFavorite: (trackId: string) => void;
  addToHistory: (track: Track) => void;
}

export const usePlayerStore = create<PlayerState>()(
  persist(
    (set, get) => ({
      currentTrack: {
        id: '1',
        title: 'Naomi',
        artist: 'Flume',
        album: 'Skin',
        artwork: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=80',
        duration: 203,
      },
      queue: [],
      isPlaying: true,
      progress: 0.65,
      shuffle: false,
      repeat: 'off',
      favoriteTrackIds: [],
      recentTracks: [],
      setTrack: (track) => {
        set({ currentTrack: track, isPlaying: true, progress: 0 });
        get().addToHistory(track);
      },
      setQueue: (tracks) => set({ queue: tracks }),
      playTrack: (track, tracks) => {
        if (tracks?.length) {
          set({ queue: tracks });
        }
        set({ currentTrack: track, isPlaying: true, progress: 0 });
        get().addToHistory(track);
      },
      togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),
      setProgress: (p) => set({ progress: p }),
      toggleShuffle: () => set((s) => ({ shuffle: !s.shuffle })),
      cycleRepeat: () =>
        set((s) => ({ repeat: s.repeat === 'off' ? 'all' : s.repeat === 'all' ? 'one' : 'off' })),
      next: () => {
        const { queue, currentTrack } = get();
        if (!queue.length) return;
        const idx = queue.findIndex((t) => t.id === currentTrack?.id);
        const nextTrack = queue[(idx + 1) % queue.length];
        set({ currentTrack: nextTrack, progress: 0, isPlaying: true });
        get().addToHistory(nextTrack);
      },
      prev: () => {
        const { queue, currentTrack } = get();
        if (!queue.length) return;
        const idx = queue.findIndex((t) => t.id === currentTrack?.id);
        const prevTrack = queue[(idx - 1 + queue.length) % queue.length];
        set({ currentTrack: prevTrack, progress: 0, isPlaying: true });
        get().addToHistory(prevTrack);
      },
      toggleFavorite: (trackId) =>
        set((s) => ({
          favoriteTrackIds: s.favoriteTrackIds.includes(trackId)
            ? s.favoriteTrackIds.filter((id) => id !== trackId)
            : [...s.favoriteTrackIds, trackId],
        })),
      addToHistory: (track) =>
        set((s) => ({
          recentTracks: [track, ...s.recentTracks.filter((item) => item.id !== track.id)].slice(0, 8),
        })),
    }),
    {
      name: 'music-player-state',
      storage: createJSONStorage(() => createStorage()),
      partialize: (state) => ({
        currentTrack: state.currentTrack,
        queue: state.queue,
        isPlaying: state.isPlaying,
        progress: state.progress,
        shuffle: state.shuffle,
        repeat: state.repeat,
        favoriteTrackIds: state.favoriteTrackIds,
        recentTracks: state.recentTracks,
      }),
    }
  )
);
