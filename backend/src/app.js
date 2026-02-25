import express from 'express';
import cors from 'cors';
import { nanoid } from 'nanoid';
import { createStore } from './store.js';

export function createApp(store = createStore()) {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
  });

  app.get('/api/todos', (_req, res) => {
    res.status(200).json(store.list());
  });

  app.post('/api/todos', (req, res) => {
    const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    if (!text) {
      return res.status(400).json({ code: 'VALIDATION_ERROR', message: 'text is required' });
    }

    const now = new Date().toISOString();
    const todo = {
      id: nanoid(),
      text,
      completed: false,
      createdAt: now,
      updatedAt: now
    };

    res.status(201).json(store.create(todo));
  });

  app.patch('/api/todos/:id', (req, res) => {
    const completed = req.body?.completed;
    if (typeof completed !== 'boolean') {
      return res.status(400).json({ code: 'VALIDATION_ERROR', message: 'completed must be boolean' });
    }

    const updated = store.update(req.params.id, { completed });
    if (!updated) {
      return res.status(404).json({ code: 'NOT_FOUND', message: 'todo not found' });
    }

    return res.status(200).json(updated);
  });

  app.delete('/api/todos/:id', (req, res) => {
    const removed = store.remove(req.params.id);
    if (!removed) {
      return res.status(404).json({ code: 'NOT_FOUND', message: 'todo not found' });
    }
    return res.status(204).send();
  });

  app.use((err, _req, res, _next) => {
    res.status(500).json({ code: 'INTERNAL_ERROR', message: 'internal server error' });
  });

  return app;
}
