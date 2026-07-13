import { create } from 'zustand';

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
  setTrack: (track: Track) => void;
  setQueue: (tracks: Track[]) => void;
  togglePlay: () => void;
  setProgress: (p: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  next: () => void;
  prev: () => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentTrack: {
    id: '1',
    title: 'Naomi',
    artist: 'Flume',
    album: 'Skin',
    artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuJp4DsHewhROrPpyWY9gq5Y1mn6si001mYtGdxgBCCwLH_a4FAMUpmJKZo3f6jjdWMWni-XDTqpv_eyVH-33j3kxW79GwvZLrUr87aqrS7O6XUsRrd0J-kymWJVsBaS_3_rYhV4Gag6J9zHlCAeiv4ZcEbzCU1U0N-XLjIkPLVrv7cdkOndj3AVZzJGtWY6rOZfdKkGXEfzMH0TLSnGSTY2pSjFoW-R1FXkQW9dyOLn8F167hvJaDH59uDJ5fX4WuFNTeASwI15Sb',
    duration: 203,
  },
  queue: [],
  isPlaying: true,
  progress: 0.65,
  shuffle: false,
  repeat: 'off',
  setTrack: (track) => set({ currentTrack: track, isPlaying: true, progress: 0 }),
  setQueue: (tracks) => set({ queue: tracks }),
  togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),
  setProgress: (p) => set({ progress: p }),
  toggleShuffle: () => set((s) => ({ shuffle: !s.shuffle })),
  cycleRepeat: () =>
    set((s) => ({ repeat: s.repeat === 'off' ? 'all' : s.repeat === 'all' ? 'one' : 'off' })),
  next: () => {
    const { queue, currentTrack } = get();
    if (!queue.length) return;
    const idx = queue.findIndex((t) => t.id === currentTrack?.id);
    const next = queue[(idx + 1) % queue.length];
    set({ currentTrack: next, progress: 0, isPlaying: true });
  },
  prev: () => {
    const { queue, currentTrack } = get();
    if (!queue.length) return;
    const idx = queue.findIndex((t) => t.id === currentTrack?.id);
    const prev = queue[(idx - 1 + queue.length) % queue.length];
    set({ currentTrack: prev, progress: 0, isPlaying: true });
  },
}));
