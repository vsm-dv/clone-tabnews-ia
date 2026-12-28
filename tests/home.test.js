import { afterAll, beforeAll, expect, test } from 'vitest';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';

let serverProcess;
let serverUrl;
let serverOutput = '';

async function getAvailablePort() {
  const server = createServer();

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });

  const { port } = server.address();
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });

  return port;
}

beforeAll(async () => {
  const port = await getAvailablePort();
  serverUrl = `http://127.0.0.1:${port}`;
  serverProcess = spawn(
    process.execPath,
    ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', String(port)],
    { stdio: ['ignore', 'pipe', 'pipe'] },
  );

  serverProcess.stdout.on('data', (chunk) => {
    serverOutput += chunk;
  });
  serverProcess.stderr.on('data', (chunk) => {
    serverOutput += chunk;
  });

  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (serverProcess.exitCode !== null) {
      throw new Error(`O servidor encerrou antes de iniciar.\n${serverOutput}`);
    }

    try {
      await fetch(serverUrl);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não iniciou a tempo.\n${serverOutput}`);
}, 35_000);

afterAll(async () => {
  if (!serverProcess || serverProcess.exitCode !== null) return;

  await new Promise((resolve) => {
    const timeout = setTimeout(() => {
      serverProcess.kill('SIGKILL');
      resolve();
    }, 5_000);

    serverProcess.once('exit', () => {
      clearTimeout(timeout);
      resolve();
    });

    serverProcess.kill('SIGTERM');
  });
});

test('a home retorna 200 e mostra “Em Construção”', async () => {
  const response = await fetch(serverUrl);
  const html = await response.text();

  expect(response.status).toBe(200);
  expect(html).toMatch(/<h1\b[^>]*>\s*Em Construção\s*<\/h1>/);
});

test('a rota de contagem retorna o total da API real do TabNews', async () => {
  const response = await fetch(`${serverUrl}/api/content-count`);
  const body = await response.json();

  expect(response.status).toBe(200);
  expect(Number.isInteger(body.total)).toBe(true);
});

test('um endereço inexistente retorna 404', async () => {
  const response = await fetch(`${serverUrl}/endereco-que-nao-existe`);

  expect(response.status).toBe(404);
});
