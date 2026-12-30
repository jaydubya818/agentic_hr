import { describe, expect, it } from 'vitest';
import employeeGrowth from '../../../data/mock/agent-responses/employee-growth.json';
import { selectMockResponseText } from './mock-responses';

describe('selectMockResponseText', () => {
  it('returns the fixed governance message regardless of input', () => {
    expect(selectMockResponseText('governance', 'anything')).toBe(
      'Governance validation runs on all agent outputs before delivery.',
    );
  });

  it('falls back to the default response when no keyword matches', () => {
    expect(selectMockResponseText('employee-growth', 'zzz-no-such-keyword-zzz')).toBe(
      employeeGrowth.defaultResponse,
    );
  });

  it('matches scenario keywords case-insensitively', () => {
    const scenario = employeeGrowth.scenarios[0]!;
    const keyword = scenario.keywords[0]!;
    expect(selectMockResponseText('employee-growth', keyword.toUpperCase())).toBe(
      scenario.response,
    );
  });

  it('returns a non-empty response for every non-governance agent', () => {
    for (const id of [
      'employee-growth',
      'supermanager',
      'skills-intelligence',
      'dynamic-learning',
      'internal-mobility',
    ] as const) {
      expect(selectMockResponseText(id, 'hello').length).toBeGreaterThan(0);
    }
  });
});
