import { afterEach, describe, expect, it, vi } from 'vitest';
import { api } from './api';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('api', () => {
  it('lists todos', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => [{ id: '1' }] }));
    const res = await api.listTodos();
    expect(res).toEqual([{ id: '1' }]);
  });

  it('throws with server message', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false, status: 400, json: async () => ({ message: 'Bad request' }) })
    );
    await expect(api.createTodo('x')).rejects.toThrow('Bad request');
  });

  it('supports 204 responses', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, status: 204, json: async () => ({}) }));
    const res = await api.deleteTodo('1');
    expect(res).toBeNull();
  });
});
