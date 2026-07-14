import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('expo-secure-store', () => ({
  getItemAsync: vi.fn(async () => null),
  setItemAsync: vi.fn(async () => undefined),
  deleteItemAsync: vi.fn(async () => undefined),
}));

import { usePlayerStore } from './playerStore';

const baseTrack = {
  id: '1',
  title: 'Naomi',
  artist: 'Flume',
  album: 'Skin',
  artwork: 'https://example.com/cover.jpg',
  duration: 203,
};

describe('usePlayerStore', () => {
  beforeEach(() => {
    usePlayerStore.setState({
      currentTrack: null,
      queue: [],
      isPlaying: false,
      progress: 0,
      shuffle: false,
      repeat: 'off',
      favoriteTrackIds: [],
      recentTracks: [],
    });
  });

  it('toggles favorites and records recently played tracks', () => {
    usePlayerStore.setState({
      currentTrack: null,
      queue: [],
      isPlaying: false,
      progress: 0,
      shuffle: false,
      repeat: 'off',
      favoriteTrackIds: [],
      recentTracks: [],
    });

    usePlayerStore.getState().setTrack(baseTrack);
    usePlayerStore.getState().toggleFavorite(baseTrack.id);

    expect(usePlayerStore.getState().favoriteTrackIds).toContain(baseTrack.id);

    usePlayerStore.getState().toggleFavorite(baseTrack.id);
    expect(usePlayerStore.getState().favoriteTrackIds).not.toContain(baseTrack.id);

    usePlayerStore.getState().addToHistory(baseTrack);
    expect(usePlayerStore.getState().recentTracks[0]?.id).toBe(baseTrack.id);
  });
});
