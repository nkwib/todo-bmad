import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  workers: 1,
  use: {
    baseURL: 'http://localhost:5173'
  },
  webServer: [
    {
      command:
        'sh -c "rm -f /tmp/todo-e2e.json && PORT=4001 TODO_DB_PATH=/tmp/todo-e2e.json npm --workspace backend run start"',
      port: 4001,
      reuseExistingServer: true
    },
    {
      command:
        'sh -c "VITE_API_BASE_URL=http://localhost:4001 npm --workspace frontend run dev -- --host 0.0.0.0 --port 5173"',
      port: 5173,
      reuseExistingServer: true
    }
  ]
});
