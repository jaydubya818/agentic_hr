import { describe, expect, it } from 'vitest';

import { MockLlmProvider } from './mock-llm';

describe('MockLlmProvider', () => {
  const provider = new MockLlmProvider();

  it('identifies itself as the mock provider', () => {
    expect(provider.name).toBe('mock');
  });

  it('echoes the most recent user message', async () => {
    const result = await provider.complete({
      messages: [
        { role: 'user', content: 'first' },
        { role: 'assistant', content: 'reply' },
        { role: 'user', content: 'second' },
      ],
    } as never);
    expect(result).toEqual({
      content: 'Mock LLM response for: second',
      provider: 'mock',
      model: 'mock-llm',
    });
  });

  it('falls back to a generic label when there is no user message', async () => {
    const result = await provider.complete({
      messages: [{ role: 'system', content: 'be helpful' }],
    } as never);
    expect(result.content).toBe('Mock LLM response for: request');
  });
});
