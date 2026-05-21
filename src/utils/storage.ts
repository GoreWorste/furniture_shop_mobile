import AsyncStorage from '@react-native-async-storage/async-storage';

const fallback = new Map<string, string>();
let nativeOk: boolean | null = null;

async function canUseNative(): Promise<boolean> {
  if (nativeOk !== null) return nativeOk;
  try {
    await AsyncStorage.setItem('__storage_probe__', '1');
    await AsyncStorage.removeItem('__storage_probe__');
    nativeOk = true;
  } catch {
    nativeOk = false;
  }
  return nativeOk;
}

export async function getItem(key: string): Promise<string | null> {
  if (await canUseNative()) {
    try {
      return await AsyncStorage.getItem(key);
    } catch {
      nativeOk = false;
    }
  }
  return fallback.get(key) ?? null;
}

export async function setItem(key: string, value: string): Promise<void> {
  if (await canUseNative()) {
    try {
      await AsyncStorage.setItem(key, value);
      return;
    } catch {
      nativeOk = false;
    }
  }
  fallback.set(key, value);
}

export async function removeItem(key: string): Promise<void> {
  if (await canUseNative()) {
    try {
      await AsyncStorage.removeItem(key);
    } catch {
      nativeOk = false;
    }
  }
  fallback.delete(key);
}
