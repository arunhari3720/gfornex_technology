
// import { spawn } from 'node:child_process';
// import { setTimeout as delay } from 'node:timers/promises';
// import { mkdir, writeFile } from 'node:fs/promises';
// import path from 'node:path';
// import puppeteer from 'puppeteer';

// const root = process.cwd();
// const dist = path.join(root, 'dist');
// const origin = 'http://127.0.0.1:4173';

// const seeds = [
//   '/',
//   '/about',
//   '/services',
//   '/process',
//   '/portfolio',
//   '/faq',
//   '/contact',
//   '/careers',
//   '/blog',
// ];

// const ignoredPrefixes = ['/master', '/api'];
// const maxPages = 500;

// let server;
// let browser;

// function startPreview() {
//   server = spawn(
//     'npx',
//     [
//       'vite',
//       'preview',
//       '--host',
//       '127.0.0.1',
//       '--port',
//       '4173',
//       '--strictPort',
//     ],
//     {
//       cwd: root,
//       stdio: 'inherit',
//       shell: process.platform === 'win32',
//     }
//   );

//   return new Promise((resolve, reject) => {
//     const timeout = setTimeout(() => {
//       reject(new Error('Vite preview did not start on port 4173.'));
//     }, 30000);

//     server.on('error', (error) => {
//       clearTimeout(timeout);
//       reject(error);
//     });

//     server.on('exit', (code) => {
//       clearTimeout(timeout);
//       reject(new Error(`Vite preview exited (${code}).`));
//     });

//     (async () => {
//       for (let i = 0; i < 60; i += 1) {
//         try {
//           const response = await fetch(origin);

//           if (response.ok) {
//             clearTimeout(timeout);
//             resolve();
//             return;
//           }
//         } catch {}

//         await delay(500);
//       }
//     })();
//   });
// }

// function normalizeUrl(href) {
//   try {
//     const url = new URL(href, origin);

//     if (url.origin !== origin || url.search || url.hash) {
//       return null;
//     }

//     let pathname = decodeURI(url.pathname).replace(/\/{2,}/g, '/');

//     if (!pathname.startsWith('/')) {
//       pathname = `/${pathname}`;
//     }

//     if (
//       ignoredPrefixes.some(
//         (prefix) =>
//           pathname === prefix || pathname.startsWith(`${prefix}/`)
//       )
//     ) {
//       return null;
//     }

//     if (
//       /\.(?:png|jpe?g|webp|svg|pdf|xml|txt|ico|css|js|map|woff2?)$/i.test(
//         pathname
//       )
//     ) {
//       return null;
//     }

//     return pathname;
//   } catch {
//     return null;
//   }
// }

// async function outputPath(route) {
//   const safe = route.split('/').filter(Boolean);
//   const directory = path.join(dist, ...safe);

//   await mkdir(directory, { recursive: true });

//   return path.join(directory, 'index.html');
// }

// async function main() {
//   console.log('[prerender] Starting Vite preview...');

//   await startPreview();

//   console.log('[prerender] Launching Puppeteer...');

//   browser = await puppeteer.launch({
//     headless: true,
//   });

//   const page = await browser.newPage();

//   page.setDefaultNavigationTimeout(45000);
//   page.setDefaultTimeout(20000);

//   const queue = [...seeds];
//   const seen = new Set();

//   let written = 0;

//   while (queue.length && seen.size < maxPages) {
//     const route = queue.shift();

//     if (!route || seen.has(route)) {
//       continue;
//     }

//     seen.add(route);

//     try {
//       console.log(`[prerender] Visiting ${route}`);

//       const response = await page.goto(
//         `${origin}${encodeURI(route)}`,
//         {
//           waitUntil: 'networkidle2',
//           timeout: 45000,
//         }
//       );

//       if (!response || response.status() >= 400) {
//         console.warn(
//           `[prerender] Skip ${route}: HTTP ${
//             response?.status() ?? 'no response'
//           }`
//         );
//         continue;
//       }

//       // Wait for React to render the page.
//       await page
//         .waitForFunction(
//           () =>
//             document.querySelector('#root')?.children.length > 0,
//           { timeout: 15000 }
//         )
//         .catch(() => {});

//       // Allow React effects and API requests to settle.
//       await delay(1200);

//       // Puppeteer-compatible H1 check.
//       const headings = await page.$$eval('h1', (elements) =>
//         elements.map((element) => element.textContent.trim())
//       );

//       const isNotFound = headings.some((text) =>
//         /page not found|404 error/i.test(text)
//       );

//       if (isNotFound) {
//         console.warn(
//           `[prerender] Skip not-found route: ${route}`
//         );
//         continue;
//       }

//       // Capture the complete rendered HTML.
//       const html = await page.content();

//       const target = await outputPath(route);

//       await writeFile(
//         target,
//         `<!doctype html>\n${html.replace(
//           /^<!DOCTYPE html>/i,
//           ''
//         )}`,
//         'utf8'
//       );

//       written += 1;

//       console.log(
//         `[prerender] ${route} -> ${path.relative(dist, target)}`
//       );

//       // Discover internal links for dynamic public routes.
//       const links = await page.$$eval('a[href]', (anchors) =>
//         anchors.map((anchor) => anchor.href)
//       );

//       for (const href of links) {
//         const next = normalizeUrl(href);

//         if (next && !seen.has(next) && !queue.includes(next)) {
//           queue.push(next);
//         }
//       }
//     } catch (error) {
//       console.warn(
//         `[prerender] Failed ${route}: ${error.message}`
//       );
//     }
//   }

//   if (written === 0) {
//     throw new Error(
//       'No routes were prerendered. Check the preview server and browser installation.'
//     );
//   }

//   console.log(
//     `[prerender] Complete: ${written} routes written.`
//   );
// }

// main()
//   .catch((error) => {
//     console.error('[prerender] Error:', error);
//     process.exitCode = 1;
//   })
//   .finally(async () => {
//     if (browser) {
//       await browser.close();
//     }

//     if (server && !server.killed) {
//       server.kill('SIGTERM');
//     }
//   });


import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { loadEnv, preview } from "vite";
import puppeteer from "puppeteer";

const env = loadEnv("production", process.cwd());

const site = "https://gfornex.com";

const api =
  (env.VITE_API_URL || env.VITE_API_BASE_URL || "")
    .trim()
    .replace(/\/+$/, "")
    .replace(/\/api$/i, "") + "/api";

const origin = "http://127.0.0.1:4173";

const read = (name) => readFile(name, "utf8");

const shell = (await read("dist/index.html")).replace(
  /<link\b[^>]*rel="canonical"[^>]*>/gi,
  ""
);

const xml = await read("public/sitemap.xml");

const routes = new Map();

for (const [, location] of xml.matchAll(
  /<loc>(.*?)<\/loc>/g
)) {
  const url = new URL(location);

  if (url.origin !== site) {
    throw Error("Unexpected sitemap domain");
  }

  const route = url.pathname.replace(/\/+$/, "") || "/";

  if (!/^\/(blog|careers)\//.test(route)) {
    routes.set(route, null);
  }
}

if (!routes.has("/")) {
  throw Error("Missing homepage in sitemap");
}

async function query(path) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(api + path, {
        signal: AbortSignal.timeout(60000),
      });

      if (!res.ok) {
        throw Error(path + " HTTP " + res.status);
      }

      const body = await res.json();

      if (!body.data || body.success === false) {
        throw Error("Invalid response for " + path);
      }

      return body;
    } catch (error) {
      if (attempt >= 3) {
        throw error;
      }

      await delay(1500 * attempt);
    }
  }
}

async function collect(endpoint, route) {
  let count = 0;

  for (let page = 1; page <= 500; page++) {
    const path =
      endpoint + "?page=" + page + "&limit=9";

    const payload = await query(path);

    if (!Array.isArray(payload.data)) {
      throw Error("Invalid list " + path);
    }

    if (page === 1) {
      routes.set(route, {
        path,
        payload,
      });
    }

    for (const item of payload.data) {
      if (!/^[a-zA-Z0-9_-]+$/.test(item.slug || "")) {
        throw Error("Invalid slug in " + path);
      }

      const key = route + "/" + item.slug;

      if (routes.has(key)) {
        throw Error("Duplicate " + key);
      }

      const detail = endpoint + "/" + item.slug;

      const result = await query(detail);

      if (
        result.data.slug !== item.slug ||
        (route === "/blog" &&
          !result.data.content?.trim())
      ) {
        throw Error("Missing content for " + key);
      }

      routes.set(key, {
        path: detail,
        payload: result,
      });

      count++;
    }

    if (count >= (payload.total ?? count)) {
      return;
    }

    if (!payload.data.length) {
      break;
    }
  }

  throw Error("Incomplete pagination for " + endpoint);
}

await Promise.all([
  collect("/blogs", "/blog"),
  collect("/jobs", "/careers"),
]);

const server = await preview({
  preview: {
    host: "127.0.0.1",
    port: 4173,
    strictPort: true,
  },
  open: false,
});

let browser;

try {
  browser = await puppeteer.launch({
    headless: "shell",
    pipe: true,
  });

  const page = await browser.newPage();

  await page.evaluateOnNewDocument(() => {
    window.__PRERENDER__ = true;
  });

  await page.setRequestInterception(true);

  let documentHtml;

  page.on("request", (req) => {
    if (
      req.isNavigationRequest() &&
      req.frame() === page.mainFrame()
    ) {
      return req.respond({
        status: 200,
        contentType: "text/html; charset=utf-8",
        body: documentHtml,
      });
    }

    if (req.url().startsWith(origin + "/")) {
      return req.continue();
    }

    return req.abort();
  });

  page.on("pageerror", (error) => {
    console.warn(error.message);
  });

  const output = new Map();

  for (const [route, snapshot] of routes) {
    console.log("[prerender]", route);

    const data = snapshot
      ? '<script type="application/json" id="public-data">' +
        JSON.stringify(snapshot).replaceAll("<", "\\u003c") +
        "</script>"
      : "";

    documentHtml = shell.replace(
      "</head>",
      () => data + "</head>"
    );

    await page.goto(origin + route, {
      waitUntil: "domcontentloaded",
    });

    await page.waitForFunction(
      (expected) =>
        document.querySelector("#root")?.innerText.trim() &&
        document.querySelector('link[rel="canonical"]')
          ?.href === expected,
      {
        timeout: 15000,
      },
      site + route
    );

    await delay(850);

    const valid = await page.evaluate((path) => {
      if (
        document.querySelectorAll(
          'link[rel="canonical"]'
        ).length !== 1 ||
        /noindex/i.test(
          document.querySelector('meta[name="robots"]')
            ?.content || ""
        )
      ) {
        return false;
      }

      if (path.startsWith("/blog/")) {
        return (
          !!document.querySelector("article h1") &&
          !!document
            .querySelector("article")
            ?.textContent.trim()
        );
      }

      if (
        path === "/blog" &&
        JSON.parse(
          document.getElementById("public-data").textContent
        ).payload.data.length
      ) {
        return !!document.querySelector(
          'a[href^="/blog/"]'
        );
      }

      return true;
    }, route);

    if (!valid) {
      throw Error("Invalid prerender for " + route);
    }

    output.set(
      route === "/"
        ? "dist/index.html"
        : "dist" + route + ".html",
      await page.content()
    );
  }

  for (const [file, html] of output) {
    await mkdir(dirname(file), {
      recursive: true,
    });

    await writeFile(file, html);
  }

  await writeFile("dist/app.html", shell);

  await writeFile(
    "dist/sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      [...routes.keys()]
        .map(
          (path) =>
            "  <url><loc>" +
            site +
            path +
            "</loc></url>"
        )
        .join("\n") +
      "\n</urlset>\n"
  );

  console.log(
    "Verified and wrote",
    output.size,
    "pages"
  );
} finally {
  await browser?.close();
  await server.close();
}
