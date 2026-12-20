import { createServer, type Server, type ServerResponse } from 'node:http';
import { getStatus } from './api/v1/status.ts';

type Handler = () => Promise<unknown>;

const routes: Record<string, Partial<Record<string, Handler>>> = {
  '/api/v1/status': { GET: getStatus },
};

export function createApp(): Server {
  return createServer(async (request, response) => {
    const { pathname } = new URL(request.url ?? '/', 'http://localhost');
    const route = routes[pathname];

    if (!route) {
      sendJson(response, 404, { error: 'Rota não encontrada.' });
      return;
    }

    const handler = route[request.method ?? 'GET'];
    if (!handler) {
      response.setHeader('allow', Object.keys(route).join(', '));
      sendJson(response, 405, { error: 'Método não permitido.' });
      return;
    }

    try {
      sendJson(response, 200, await handler());
    } catch (error) {
      console.error(error);
      sendJson(response, 500, { error: 'Erro interno do servidor.' });
    }
  });
}

function sendJson(response: ServerResponse, statusCode: number, body: unknown): void {
  response.writeHead(statusCode, { 'content-type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(body));
}
