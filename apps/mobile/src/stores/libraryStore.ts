import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { createStorage } from '../services/storage';

export interface LibraryState {
  autoplay: boolean;
  themeMode: 'dark' | 'light';
  setAutoplay: (value: boolean) => void;
  setThemeMode: (themeMode: 'dark' | 'light') => void;
}

export const useLibraryStore = create<LibraryState>()(
  persist(
    (set) => ({
      autoplay: true,
      themeMode: 'dark',
      setAutoplay: (value) => set({ autoplay: value }),
      setThemeMode: (themeMode) => set({ themeMode }),
    }),
    {
      name: 'music-player-library',
      storage: createJSONStorage(() => createStorage()),
    }
  )
);
