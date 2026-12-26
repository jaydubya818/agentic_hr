import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  getDataProviderMode,
  isSupabasePersistenceRequested,
  shouldUseHrisRead,
  shouldUseMockData,
  shouldUseSupabaseProvider,
} from './provider-config';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('shouldUseMockData', () => {
  it('defaults to mock data when USE_MOCK_DATA is unset or unrecognised', () => {
    vi.stubEnv('USE_MOCK_DATA', '');
    expect(shouldUseMockData()).toBe(true);
    vi.stubEnv('USE_MOCK_DATA', 'maybe');
    expect(shouldUseMockData()).toBe(true);
  });

  it('honours explicit true and false', () => {
    vi.stubEnv('USE_MOCK_DATA', 'true');
    expect(shouldUseMockData()).toBe(true);
    vi.stubEnv('USE_MOCK_DATA', 'false');
    expect(shouldUseMockData()).toBe(false);
  });
});

describe('shouldUseSupabaseProvider', () => {
  it('needs both USE_MOCK_DATA=false and a non-blank DATABASE_URL', () => {
    vi.stubEnv('USE_MOCK_DATA', 'false');
    vi.stubEnv('DATABASE_URL', 'postgres://example/db');
    expect(isSupabasePersistenceRequested()).toBe(true);
    expect(shouldUseSupabaseProvider()).toBe(true);
    expect(getDataProviderMode()).toBe('supabase');
  });

  it('stays on mock when DATABASE_URL is missing or only whitespace', () => {
    vi.stubEnv('USE_MOCK_DATA', 'false');
    vi.stubEnv('DATABASE_URL', '   ');
    expect(shouldUseSupabaseProvider()).toBe(false);
    expect(getDataProviderMode()).toBe('mock');
  });

  it('stays on mock when a DATABASE_URL is set but mock data is not turned off', () => {
    vi.stubEnv('USE_MOCK_DATA', 'true');
    vi.stubEnv('DATABASE_URL', 'postgres://example/db');
    expect(shouldUseSupabaseProvider()).toBe(false);
    expect(getDataProviderMode()).toBe('mock');
  });
});

describe('shouldUseHrisRead', () => {
  it('is off unless USE_HRIS_READ is exactly "true"', () => {
    vi.stubEnv('USE_HRIS_READ', '');
    expect(shouldUseHrisRead()).toBe(false);
    vi.stubEnv('USE_HRIS_READ', '1');
    expect(shouldUseHrisRead()).toBe(false);
    vi.stubEnv('USE_HRIS_READ', 'true');
    expect(shouldUseHrisRead()).toBe(true);
  });
});
