
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import puppeteer from 'puppeteer';

const root = process.cwd();
const dist = path.join(root, 'dist');
const origin = 'http://127.0.0.1:4173';

const seeds = [
  '/',
  '/about',
  '/services',
  '/process',
  '/portfolio',
  '/faq',
  '/contact',
  '/careers',
  '/blog',
];

const ignoredPrefixes = ['/master', '/api'];
const maxPages = 500;

let server;
let browser;

function startPreview() {
  server = spawn(
    'npx',
    [
      'vite',
      'preview',
      '--host',
      '127.0.0.1',
      '--port',
      '4173',
      '--strictPort',
    ],
    {
      cwd: root,
      stdio: 'inherit',
      shell: process.platform === 'win32',
    }
  );

  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      reject(new Error('Vite preview did not start on port 4173.'));
    }, 30000);

    server.on('error', (error) => {
      clearTimeout(timeout);
      reject(error);
    });

    server.on('exit', (code) => {
      clearTimeout(timeout);
      reject(new Error(`Vite preview exited (${code}).`));
    });

    (async () => {
      for (let i = 0; i < 60; i += 1) {
        try {
          const response = await fetch(origin);

          if (response.ok) {
            clearTimeout(timeout);
            resolve();
            return;
          }
        } catch {}

        await delay(500);
      }
    })();
  });
}

function normalizeUrl(href) {
  try {
    const url = new URL(href, origin);

    if (url.origin !== origin || url.search || url.hash) {
      return null;
    }

    let pathname = decodeURI(url.pathname).replace(/\/{2,}/g, '/');

    if (!pathname.startsWith('/')) {
      pathname = `/${pathname}`;
    }

    if (
      ignoredPrefixes.some(
        (prefix) =>
          pathname === prefix || pathname.startsWith(`${prefix}/`)
      )
    ) {
      return null;
    }

    if (
      /\.(?:png|jpe?g|webp|svg|pdf|xml|txt|ico|css|js|map|woff2?)$/i.test(
        pathname
      )
    ) {
      return null;
    }

    return pathname;
  } catch {
    return null;
  }
}

async function outputPath(route) {
  const safe = route.split('/').filter(Boolean);
  const directory = path.join(dist, ...safe);

  await mkdir(directory, { recursive: true });

  return path.join(directory, 'index.html');
}

async function main() {
  console.log('[prerender] Starting Vite preview...');

  await startPreview();

  console.log('[prerender] Launching Puppeteer...');

  browser = await puppeteer.launch({
    headless: true,
  });

  const page = await browser.newPage();

  page.setDefaultNavigationTimeout(45000);
  page.setDefaultTimeout(20000);

  const queue = [...seeds];
  const seen = new Set();

  let written = 0;

  while (queue.length && seen.size < maxPages) {
    const route = queue.shift();

    if (!route || seen.has(route)) {
      continue;
    }

    seen.add(route);

    try {
      console.log(`[prerender] Visiting ${route}`);

      const response = await page.goto(
        `${origin}${encodeURI(route)}`,
        {
          waitUntil: 'networkidle2',
          timeout: 45000,
        }
      );

      if (!response || response.status() >= 400) {
        console.warn(
          `[prerender] Skip ${route}: HTTP ${
            response?.status() ?? 'no response'
          }`
        );
        continue;
      }

      // Wait for React to render the page.
      await page
        .waitForFunction(
          () =>
            document.querySelector('#root')?.children.length > 0,
          { timeout: 15000 }
        )
        .catch(() => {});

      // Allow React effects and API requests to settle.
      await delay(1200);

      // Puppeteer-compatible H1 check.
      const headings = await page.$$eval('h1', (elements) =>
        elements.map((element) => element.textContent.trim())
      );

      const isNotFound = headings.some((text) =>
        /page not found|404 error/i.test(text)
      );

      if (isNotFound) {
        console.warn(
          `[prerender] Skip not-found route: ${route}`
        );
        continue;
      }

      // Capture the complete rendered HTML.
      const html = await page.content();

      const target = await outputPath(route);

      await writeFile(
        target,
        `<!doctype html>\n${html.replace(
          /^<!DOCTYPE html>/i,
          ''
        )}`,
        'utf8'
      );

      written += 1;

      console.log(
        `[prerender] ${route} -> ${path.relative(dist, target)}`
      );

      // Discover internal links for dynamic public routes.
      const links = await page.$$eval('a[href]', (anchors) =>
        anchors.map((anchor) => anchor.href)
      );

      for (const href of links) {
        const next = normalizeUrl(href);

        if (next && !seen.has(next) && !queue.includes(next)) {
          queue.push(next);
        }
      }
    } catch (error) {
      console.warn(
        `[prerender] Failed ${route}: ${error.message}`
      );
    }
  }

  if (written === 0) {
    throw new Error(
      'No routes were prerendered. Check the preview server and browser installation.'
    );
  }

  console.log(
    `[prerender] Complete: ${written} routes written.`
  );
}

main()
  .catch((error) => {
    console.error('[prerender] Error:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (browser) {
      await browser.close();
    }

    if (server && !server.killed) {
      server.kill('SIGTERM');
    }
  });
