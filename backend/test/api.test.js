import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { createStore } from '../src/store.js';

function setup() {
  const dbPath = path.join(os.tmpdir(), `todos-test-${Date.now()}-${Math.random()}.json`);
  const store = createStore(dbPath);
  const app = createApp(store);
  return { app, dbPath };
}

describe('todo api', () => {
  let app;
  let dbPath;

  beforeEach(() => {
    ({ app, dbPath } = setup());
  });

  it('creates and lists todos', async () => {
    const created = await request(app).post('/api/todos').send({ text: 'Ship BMAD demo' });
    expect(created.status).toBe(201);
    expect(created.body.text).toBe('Ship BMAD demo');

    const listed = await request(app).get('/api/todos');
    expect(listed.status).toBe(200);
    expect(listed.body).toHaveLength(1);
    expect(listed.body[0].id).toBe(created.body.id);
  });

  it('rejects empty todo text', async () => {
    const res = await request(app).post('/api/todos').send({ text: '   ' });
    expect(res.status).toBe(400);
    expect(res.body.code).toBe('VALIDATION_ERROR');
  });

  it('toggles completion', async () => {
    const created = await request(app).post('/api/todos').send({ text: 'Test toggle' });
    const toggled = await request(app)
      .patch(`/api/todos/${created.body.id}`)
      .send({ completed: true });

    expect(toggled.status).toBe(200);
    expect(toggled.body.completed).toBe(true);
  });

  it('deletes todo', async () => {
    const created = await request(app).post('/api/todos').send({ text: 'Delete me' });
    const del = await request(app).delete(`/api/todos/${created.body.id}`);
    expect(del.status).toBe(204);

    const listed = await request(app).get('/api/todos');
    expect(listed.body).toHaveLength(0);
  });

  it('persists data to filesystem', async () => {
    await request(app).post('/api/todos').send({ text: 'Persisted' });
    const raw = fs.readFileSync(dbPath, 'utf-8');
    expect(raw).toContain('Persisted');
  });
});
