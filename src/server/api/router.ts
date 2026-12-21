import { Router, type ErrorRequestHandler, type RequestHandler } from 'express';
import { getStatus } from './v1/status';

export const apiRouter = Router();

apiRouter
  .route('/v1/status')
  .get(async (_request, response) => {
    response.json(await getStatus());
  })
  .all(methodNotAllowed('GET'));

apiRouter.use((_request, response) => {
  response.status(404).json({ error: 'Rota não encontrada.' });
});

// O Express só reconhece um handler de erro quando ele declara os 4 parâmetros.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
apiRouter.use(((error, _request, response, _next) => {
  console.error(error);
  response.status(500).json({ error: 'Erro interno do servidor.' });
}) satisfies ErrorRequestHandler);

function methodNotAllowed(...allowed: string[]): RequestHandler {
  return (_request, response) => {
    response.set('allow', allowed.join(', '));
    response.status(405).json({ error: 'Método não permitido.' });
  };
}
