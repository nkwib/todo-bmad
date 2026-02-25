import fs from 'node:fs';
import path from 'node:path';

const DEFAULT_DB = process.env.TODO_DB_PATH || path.resolve(process.cwd(), 'data', 'todos.json');

function ensureDir(filePath) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function readData(filePath) {
  if (!fs.existsSync(filePath)) {
    return [];
  }
  const raw = fs.readFileSync(filePath, 'utf-8');
  if (!raw.trim()) {
    return [];
  }
  return JSON.parse(raw);
}

function writeData(filePath, todos) {
  ensureDir(filePath);
  fs.writeFileSync(filePath, `${JSON.stringify(todos, null, 2)}\n`, 'utf-8');
}

export function createStore(dbPath = DEFAULT_DB) {
  return {
    dbPath,
    list() {
      return readData(dbPath).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },
    create(todo) {
      const todos = readData(dbPath);
      todos.push(todo);
      writeData(dbPath, todos);
      return todo;
    },
    update(id, patch) {
      const todos = readData(dbPath);
      const idx = todos.findIndex((t) => t.id === id);
      if (idx === -1) {
        return null;
      }
      todos[idx] = { ...todos[idx], ...patch, updatedAt: new Date().toISOString() };
      writeData(dbPath, todos);
      return todos[idx];
    },
    remove(id) {
      const todos = readData(dbPath);
      const idx = todos.findIndex((t) => t.id === id);
      if (idx === -1) {
        return false;
      }
      todos.splice(idx, 1);
      writeData(dbPath, todos);
      return true;
    }
  };
}
