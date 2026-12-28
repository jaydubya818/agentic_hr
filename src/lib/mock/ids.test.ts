import { describe, expect, it } from 'vitest';

import {
  DEMO_EMPLOYEE_ID,
  DEMO_MANAGER_EMPLOYEE_ID,
  DEMO_MANAGER_USER_ID,
  DEMO_USER_ID,
  MOCK_IDS,
} from './ids';

const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

function collectIds(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  return Object.values(value as Record<string, unknown>).flatMap(collectIds);
}

describe('MOCK_IDS', () => {
  const ids = collectIds(MOCK_IDS);

  it('contains only well-formed v4 UUIDs', () => {
    for (const id of ids) expect(id).toMatch(UUID_V4);
  });

  it('never reuses an ID across fixtures', () => {
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('points the demo constants at the matching fixtures', () => {
    expect(DEMO_USER_ID).toBe(MOCK_IDS.users.alex);
    expect(DEMO_EMPLOYEE_ID).toBe(MOCK_IDS.employees.alex);
    expect(DEMO_MANAGER_USER_ID).toBe(MOCK_IDS.users.jordan);
    expect(DEMO_MANAGER_EMPLOYEE_ID).toBe(MOCK_IDS.employees.jordan);
  });
});
