import { spawn } from 'node:child_process';

export async function startApiServer(): Promise<{
  url: string;
  close: () => Promise<void>;
}> {
  const child = spawn(process.execPath, ['--env-file=.env.development', 'server/main.ts'], {
    env: { ...process.env, PORT: '0' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  let output = '';
  const url = await new Promise<string>((resolve, reject) => {
    const timeout = setTimeout(() => {
      child.kill();
      reject(new Error(`O servidor da API não subiu a tempo.\n${output}`));
    }, 10_000);

    const onData = (chunk: Buffer) => {
      output += chunk.toString();
      const match = /API ouvindo em (http:\/\/\S+)/.exec(output);
      if (match) {
        clearTimeout(timeout);
        resolve(match[1]);
      }
    };
    child.stdout.on('data', onData);
    child.stderr.on('data', onData);
    child.once('exit', (code) => {
      clearTimeout(timeout);
      reject(new Error(`O servidor da API encerrou com código ${code}.\n${output}`));
    });
  });

  return {
    url,
    close: () =>
      new Promise((resolve) => {
        if (child.exitCode !== null) {
          resolve();
          return;
        }
        child.once('exit', () => resolve());
        child.kill();
      }),
  };
}
