import { chromium, type Browser } from 'playwright';
import { afterAll, beforeAll, expect, test } from 'vitest';
import { startStaticServer } from '../support/static-server';

const home = {
  title: 'aznews.ai — Catequese',
  heading: 'aznews.ai',
  subtitle:
    'Inteligência artificial em diálogo com a fé — a catequese como encontro, não como programação.',
  caption: 'A I.A. aprende o caminho — catequese católica como acolhida da razão e da revelação.',
  footer: 'Projeto aznews.ai · Curso Dev',
  imageAlt:
    'Ilustração: uma inteligência artificial humanoide recebe catequese de uma catequista católica em uma sala de formação, com luz de vitral e crucifixo ao fundo.',
};

let baseUrl = '';
let browser: Browser | undefined;
let closeServer: (() => Promise<void>) | undefined;

beforeAll(async () => {
  const server = await startStaticServer('dist/aznews/browser');
  baseUrl = server.url;
  closeServer = server.close;

  try {
    browser = await chromium.launch();
  } catch (error) {
    await closeServer();
    closeServer = undefined;
    throw error;
  }
});

afterAll(async () => {
  await browser?.close();
  await closeServer?.();
});

test('a home responde 200 e mostra o conteúdo da página inicial', async () => {
  const response = await fetch(`${baseUrl}/`);
  expect(response.status).toBe(200);

  const page = await openBrowser().newPage();
  try {
    const navigation = await page.goto(`${baseUrl}/`, { waitUntil: 'domcontentloaded' });
    expect(navigation?.status()).toBe(200);
    expect(await page.title()).toBe(home.title);
    expect(text(await page.locator('h1').innerText())).toBe(home.heading);
    expect(text(await page.locator('.subtitle').innerText())).toBe(home.subtitle);
    expect(text(await page.locator('.figcaption').innerText())).toBe(home.caption);
    expect(text(await page.locator('.footer').innerText())).toBe(home.footer);
    expect(await page.locator('img').getAttribute('alt')).toBe(home.imageAlt);
  } finally {
    await page.close();
  }
});

test('um endereço que não existe responde 404', async () => {
  const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);
  expect(response.status).toBe(404);
});

function openBrowser(): Browser {
  if (!browser) {
    throw new Error('O navegador de teste não foi iniciado.');
  }
  return browser;
}

function text(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}
