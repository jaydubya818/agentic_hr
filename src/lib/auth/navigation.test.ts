import { existsSync } from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

import { getNavForRole, getRoleAreaLabel } from './navigation';
import type { DemoRole } from './types';

const roles: DemoRole[] = ['employee', 'manager', 'hr'];

describe('getNavForRole', () => {
  it('gives every role a Settings footer as the last item', () => {
    for (const role of roles) {
      const nav = getNavForRole(role);
      expect(nav[nav.length - 1]).toEqual({ label: 'Settings', href: '/settings' });
    }
  });

  it('shows employees only employee routes plus Settings', () => {
    const hrefs = getNavForRole('employee').map((item) => item.href);
    expect(hrefs.every((href) => href.startsWith('/employee/') || href === '/settings')).toBe(true);
  });

  it('gives managers the employee routes plus the manager routes', () => {
    const hrefs = getNavForRole('manager').map((item) => item.href);
    expect(hrefs).toContain('/employee/home');
    expect(hrefs).toContain('/manager/home');
    expect(hrefs.some((href) => href.startsWith('/hr/'))).toBe(false);
  });

  it('keeps HR on HR routes only, never employee or manager routes', () => {
    const hrefs = getNavForRole('hr').map((item) => item.href);
    expect(hrefs).toContain('/hr/audit');
    expect(
      hrefs.some((href) => href.startsWith('/employee/') || href.startsWith('/manager/')),
    ).toBe(false);
  });

  it('has no duplicate hrefs within a role', () => {
    for (const role of roles) {
      const hrefs = getNavForRole(role).map((item) => item.href);
      expect(new Set(hrefs).size).toBe(hrefs.length);
    }
  });

  it('only links to pages that exist under src/app/(app)', () => {
    for (const role of roles) {
      for (const { href } of getNavForRole(role)) {
        const dir = path.join(process.cwd(), 'src', 'app', '(app)', ...href.split('/').filter(Boolean));
        expect(existsSync(path.join(dir, 'page.tsx')), `${role}: ${href}`).toBe(true);
      }
    }
  });

  it('falls back to the employee navigation for an unknown role', () => {
    expect(getNavForRole('nobody' as DemoRole)).toEqual(getNavForRole('employee'));
  });
});

describe('getRoleAreaLabel', () => {
  it('labels each role area', () => {
    expect(getRoleAreaLabel('employee')).toBe('Employee');
    expect(getRoleAreaLabel('manager')).toBe('Manager');
    expect(getRoleAreaLabel('hr')).toBe('HR');
  });

  it('falls back to the product name for an unknown role', () => {
    expect(getRoleAreaLabel('nobody' as DemoRole)).toBe('GrowthOS');
  });
});
