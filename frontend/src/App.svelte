<script>
  import { onMount } from 'svelte';
  import { api } from './api';

  let todos = [];
  let text = '';
  let loading = true;
  let error = '';

  async function loadTodos() {
    loading = true;
    error = '';
    try {
      todos = await api.listTodos();
    } catch (err) {
      error = err.message;
    } finally {
      loading = false;
    }
  }

  async function addTodo() {
    const trimmed = text.trim();
    if (!trimmed) {
      error = 'Please enter a task.';
      return;
    }

    error = '';
    try {
      const created = await api.createTodo(trimmed);
      todos = [created, ...todos];
      text = '';
    } catch (err) {
      error = err.message;
    }
  }

  async function toggleTodo(todo) {
    try {
      const updated = await api.toggleTodo(todo.id, !todo.completed);
      todos = todos.map((item) => (item.id === todo.id ? updated : item));
    } catch (err) {
      error = err.message;
    }
  }

  async function removeTodo(id) {
    try {
      await api.deleteTodo(id);
      todos = todos.filter((item) => item.id !== id);
    } catch (err) {
      error = err.message;
    }
  }

  onMount(loadTodos);
</script>

<main class="app">
  <h1>Todo App</h1>

  <form
    class="new-todo"
    on:submit|preventDefault={addTodo}
    aria-label="Create todo"
  >
    <input bind:value={text} placeholder="Add a task" aria-label="Todo text" />
    <button type="submit">Add</button>
  </form>

  {#if error}
    <p class="error" role="alert">{error}</p>
  {/if}

  {#if loading}
    <p data-testid="loading">Loading todos...</p>
  {:else if todos.length === 0}
    <p data-testid="empty">No todos yet.</p>
  {:else}
    <ul class="todo-list">
      {#each todos as todo (todo.id)}
        <li class:completed={todo.completed}>
          <label>
            <input
              type="checkbox"
              checked={todo.completed}
              on:change={() => toggleTodo(todo)}
              aria-label={`Mark ${todo.text}`}
            />
            <span>{todo.text}</span>
          </label>
          <button on:click={() => removeTodo(todo.id)} aria-label={`Delete ${todo.text}`}>
            Delete
          </button>
        </li>
      {/each}
    </ul>
  {/if}
</main>
