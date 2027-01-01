import { describe, expect, it } from 'vitest';

import * as enums from './enums';

const allEnums = Object.entries(enums).filter(
  ([, value]) => typeof value === 'function' && 'enumValues' in value && 'enumName' in value,
) as [string, { enumName: string; enumValues: readonly string[] }][];

describe('db schema enums', () => {
  it('exports at least one pg enum', () => {
    expect(allEnums.length).toBeGreaterThan(0);
  });

  it('uses unique snake_case enum names', () => {
    const names = allEnums.map(([, e]) => e.enumName);
    expect(new Set(names).size).toBe(names.length);
    for (const name of names) {
      expect(name).toMatch(/^[a-z][a-z0-9_]*$/);
    }
  });

  it('has non-empty, unique, snake_case values in every enum', () => {
    for (const [exportName, e] of allEnums) {
      expect(e.enumValues.length, exportName).toBeGreaterThan(0);
      expect(new Set(e.enumValues).size, exportName).toBe(e.enumValues.length);
      for (const value of e.enumValues) {
        expect(value, `${exportName}.${value}`).toMatch(/^[a-z][a-z0-9_]*$/);
      }
    }
  });

  it('defines the five user roles', () => {
    expect([...enums.userRoleEnum.enumValues]).toEqual([
      'employee',
      'manager',
      'hr_admin',
      'org_admin',
      'executive_readonly',
    ]);
  });
});
