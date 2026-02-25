import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App.svelte';
import { api } from './api';

vi.mock('./api', () => ({
  api: {
    listTodos: vi.fn(),
    createTodo: vi.fn(),
    toggleTodo: vi.fn(),
    deleteTodo: vi.fn()
  }
}));

beforeEach(() => {
  vi.resetAllMocks();
});

afterEach(() => {
  cleanup();
});

describe('App', () => {
  it('shows empty state', async () => {
    api.listTodos.mockResolvedValue([]);
    render(App);
    expect(await screen.findByTestId('empty')).toBeInTheDocument();
  });

  it('creates todo', async () => {
    api.listTodos.mockResolvedValue([]);
    api.createTodo.mockResolvedValue({ id: '1', text: 'Do it', completed: false });
    render(App);

    await screen.findByTestId('empty');
    await fireEvent.input(screen.getByLabelText('Todo text'), { target: { value: 'Do it' } });
    await fireEvent.submit(screen.getByLabelText('Create todo'));

    expect(await screen.findByText('Do it')).toBeInTheDocument();
  });

  it('toggles todo', async () => {
    api.listTodos.mockResolvedValue([{ id: '1', text: 'Task', completed: false }]);
    api.toggleTodo.mockResolvedValue({ id: '1', text: 'Task', completed: true });
    render(App);

    await screen.findByText('Task');
    await fireEvent.click(screen.getByRole('checkbox', { name: 'Mark Task' }));

    await waitFor(() => {
      const item = screen.getByText('Task').closest('li');
      expect(item.className).toContain('completed');
    });
  });
});
