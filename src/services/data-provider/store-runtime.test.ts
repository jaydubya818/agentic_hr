import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  clearSupabaseStoreCache,
  didSupabaseStoreLoadFail,
  ensureSupabaseStoreLoaded,
  getCachedSupabaseStore,
} from './store-runtime';
import type { MockDataStore } from './types';

const fakeStore = { marker: 'store' } as unknown as MockDataStore;

describe('store-runtime', () => {
  beforeEach(() => {
    clearSupabaseStoreCache();
  });

  it('loads once and caches the store', async () => {
    const loader = vi.fn().mockResolvedValue(fakeStore);
    expect(await ensureSupabaseStoreLoaded(loader)).toBe(fakeStore);
    expect(await ensureSupabaseStoreLoaded(loader)).toBe(fakeStore);
    expect(loader).toHaveBeenCalledTimes(1);
    expect(getCachedSupabaseStore()).toBe(fakeStore);
  });

  it('shares one in-flight load between concurrent callers', async () => {
    const loader = vi.fn().mockResolvedValue(fakeStore);
    const [a, b] = await Promise.all([
      ensureSupabaseStoreLoaded(loader),
      ensureSupabaseStoreLoaded(loader),
    ]);
    expect(a).toBe(fakeStore);
    expect(b).toBe(fakeStore);
    expect(loader).toHaveBeenCalledTimes(1);
  });

  it('marks a null result as failed and does not retry', async () => {
    const loader = vi.fn().mockResolvedValue(null);
    expect(await ensureSupabaseStoreLoaded(loader)).toBeNull();
    expect(didSupabaseStoreLoadFail()).toBe(true);
    expect(await ensureSupabaseStoreLoaded(loader)).toBeNull();
    expect(loader).toHaveBeenCalledTimes(1);
  });

  it('marks a rejected loader as failed', async () => {
    const loader = vi.fn().mockRejectedValue(new Error('boom'));
    expect(await ensureSupabaseStoreLoaded(loader)).toBeNull();
    expect(didSupabaseStoreLoadFail()).toBe(true);
  });

  it('clearSupabaseStoreCache resets cache and failure state', async () => {
    await ensureSupabaseStoreLoaded(vi.fn().mockResolvedValue(null));
    clearSupabaseStoreCache();
    expect(didSupabaseStoreLoadFail()).toBe(false);
    expect(getCachedSupabaseStore()).toBeNull();
    const loader = vi.fn().mockResolvedValue(fakeStore);
    expect(await ensureSupabaseStoreLoaded(loader)).toBe(fakeStore);
  });
});
