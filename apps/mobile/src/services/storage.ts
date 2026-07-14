import * as SecureStore from 'expo-secure-store';

function getPlatformStorage() {
  if (typeof window !== 'undefined' && 'localStorage' in window) {
    return window.localStorage;
  }

  return null;
}

export function createStorage() {
  const webStorage = getPlatformStorage();

  return {
    getItem: async (name: string) => {
      try {
        if (webStorage) {
          return webStorage.getItem(name);
        }

        return await SecureStore.getItemAsync(name);
      } catch {
        return null;
      }
    },
    setItem: async (name: string, value: string) => {
      try {
        if (webStorage) {
          webStorage.setItem(name, value);
          return;
        }

        await SecureStore.setItemAsync(name, value);
      } catch {
        // Ignore storage failures and keep the app responsive.
      }
    },
    removeItem: async (name: string) => {
      try {
        if (webStorage) {
          webStorage.removeItem(name);
          return;
        }

        await SecureStore.deleteItemAsync(name);
      } catch {
        // Ignore storage failures and keep the app responsive.
      }
    },
  };
}
