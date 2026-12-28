import { afterAll, beforeAll, expect, test } from 'vitest';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { loadEnvConfig } from '@next/env';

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
  const originalNodeEnv = process.env.NODE_ENV;
  process.env.NODE_ENV = 'development';
  const { combinedEnv } = loadEnvConfig(process.cwd(), true);
  process.env.NODE_ENV = originalNodeEnv;
  const port = await getAvailablePort();
  serverUrl = `http://127.0.0.1:${port}`;
  serverProcess = spawn(
    process.execPath,
    ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', String(port)],
    { stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, ...combinedEnv } },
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
      await fetch(`${serverUrl}/api/v1/status`);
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

test('retorna a data, a hora e o estado real do PostgreSQL', async () => {
  const response = await fetch(`${serverUrl}/api/v1/status`);
  const body = await response.json();

  expect(response.status, `${JSON.stringify(body)}\n${serverOutput}`).toBe(200);
  expect(Date.parse(body.updated_at)).not.toBeNaN();
  expect(body.database.version).toMatch(/^PostgreSQL 19\.0/);
  expect(body.database.max_connections).toBeGreaterThan(0);
  expect(body.database.open_connections).toBeGreaterThan(0);
});

test('faz uma requisição adicional à rota de status', async () => {
  await fetch(`${serverUrl}/api/v1/status`);
});
