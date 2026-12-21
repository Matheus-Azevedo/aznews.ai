import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { startAppServer } from '../../../../support/app-server';

let baseUrl = '';
let closeServer: (() => Promise<void>) | undefined;

beforeAll(async () => {
  const server = await startAppServer();
  baseUrl = server.url;
  closeServer = server.close;
});

afterAll(async () => {
  await closeServer?.();
});

describe('GET /api/v1/status', () => {
  test('responde 200 com a data atual e os dados do banco', async () => {
    const before = Date.now();
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const after = Date.now();

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('application/json');

    const body = await response.json();

    expect(body.updated_at).toBe(new Date(body.updated_at).toISOString());
    const updatedAt = Date.parse(body.updated_at);
    expect(updatedAt).toBeGreaterThanOrEqual(before - 1_000);
    expect(updatedAt).toBeLessThanOrEqual(after + 1_000);

    expect(body.dependencies.database).toEqual({
      version: '19.0',
      max_connections: 100,
      opened_connections: 1,
    });
  });

  test('responde 405 para um método não suportado', async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`, { method: 'POST' });

    expect(response.status).toBe(405);
    expect(response.headers.get('allow')).toBe('GET');
  });
});
