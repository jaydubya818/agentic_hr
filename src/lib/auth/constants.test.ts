import { describe, expect, it } from 'vitest';

import {
  ACTIVE_ROLE_COOKIE,
  AUTH_PATHS,
  PUBLIC_PATHS,
  ROLE_HOME_PATHS,
  SESSION_COOKIE,
} from './constants';

describe('auth constants', () => {
  it('uses distinct cookie names', () => {
    expect(SESSION_COOKIE).not.toBe(ACTIVE_ROLE_COOKIE);
  });

  it('maps every role to a home path under its own prefix', () => {
    for (const [role, path] of Object.entries(ROLE_HOME_PATHS)) {
      expect(path).toBe(`/${role}/home`);
    }
    expect(Object.keys(ROLE_HOME_PATHS).sort()).toEqual(['employee', 'hr', 'manager']);
  });

  it('keeps auth paths public so signed-out users can reach them', () => {
    for (const path of AUTH_PATHS) {
      expect(PUBLIC_PATHS).toContain(path);
    }
  });
});
