import type { AddressInfo } from 'node:net';
import { createApp } from './app.ts';

const port = Number(process.env['PORT'] ?? 3000);
const host = process.env['HOST'] ?? '127.0.0.1';

const server = createApp();

server.listen(port, host, () => {
  const address = server.address() as AddressInfo;
  console.log(`API ouvindo em http://${host}:${address.port}`);
});
