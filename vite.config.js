import fs from "node:fs";
import path from "node:path";
import { createServer, defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const SITE_URL = "https://myo-jet-aung.vercel.app";
const SITE_NAME = "Myo Jet Aung";
const SITE_TITLE =
  "Myo Jet Aung — Full-Stack Developer & IT Executive | Portfolio";
const SITE_DESCRIPTION =
  "Myo Jet Aung is a Full-Stack Developer and IT Executive based in Yangon, Myanmar. Explore React, Node.js, and database projects, technical skills, experience, and contact details.";

const CSP_BASE =
  "default-src 'self'; script-src 'self' https://va.vercel-scripts.com https://vercel.live; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://vercel.live; font-src 'self'; connect-src 'self' https://va.vercel-scripts.com https://vitals.vercel-insights.com https://vercel.live; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'; upgrade-insecure-requests";
// frame-ancestors is only valid in HTTP response headers, not in <meta> tags.
const CSP_META = CSP_BASE.replace("frame-ancestors 'none'; ", "");

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/og-image.png`,
      jobTitle: "Full-Stack Developer & IT Executive",
      description:
        "Full-Stack Developer, AI creator, and IT Executive based in Yangon, Myanmar. Works with React, Node.js, Express, MySQL, and practical IT operations.",
      email: "mailto:zmyujatawng@gmail.com",
      telephone: "+959673636576",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Yangon",
        addressCountry: "MM",
      },
      worksFor: {
        "@type": "Organization",
        name: "Myanmar Shining Star Company",
      },
      knowsAbout: [
        "Full-Stack Web Development",
        "React",
        "JavaScript",
        "Node.js",
        "Express.js",
        "MySQL",
        "Tailwind CSS",
        "REST APIs",
        "Progressive Web Apps",
        "IT Operations",
        "Network Support",
        "Video Editing",
      ],
      sameAs: ["https://t.me/jetjetofficial2"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${SITE_NAME} — Portfolio`,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
      author: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#person` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
  ],
};

const jsonLd = JSON.stringify(structuredData).replace(/</g, "\\u003c");

function loadEnvFile(filePath = ".env") {
  try {
    const content = fs.readFileSync(filePath, "utf8");
    for (const rawLine of content.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const match = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
      if (!match) continue;
      const [, key, rawValue] = match;
      if (process.env[key] !== undefined && process.env[key] !== "") continue;
      const value = rawValue.replace(/^(['"])(.*)\1$/, "$2");
      process.env[key] = value;
    }
  } catch {
    // .env is optional
  }
}

function apiDevPlugin() {
  const apiModules = {
    "/api/contact": "/api/contact.js",
    "/api/visitors": "/api/visitors.js",
  };

  return {
    name: "portfolio-api-dev",
    apply: "serve",
    configureServer(server) {
      loadEnvFile(path.resolve(server.config.root, ".env"));
      server.middlewares.use(async (req, res, next) => {
        const pathname = (req.url || "/").split("?")[0];
        const modulePath = apiModules[pathname];
        if (!modulePath) {
          next();
          return;
        }

        try {
          const mod = await server.ssrLoadModule(modulePath);
          const handler = mod.default;
          if (typeof handler !== "function") {
            throw new Error(`${modulePath} does not export a default handler`);
          }

          if (req.method === "POST") {
            let body = "";
            for await (const chunk of req) body += chunk;
            try {
              req.body = body ? JSON.parse(body) : {};
            } catch {
              req.body = {};
            }
          }

          const wrapped = Object.assign(res, {
            status(code) {
              res.statusCode = code;
              return wrapped;
            },
            json(payload) {
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify(payload));
              return wrapped;
            },
          });

          await handler(req, wrapped);
        } catch (error) {
          console.error("Contact API (dev) error:", error);
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(
            JSON.stringify({
              error: "Local API failed. Check the dev server terminal.",
            }),
          );
        }
      });
    },
  };
}

function virtualDocumentPlugin() {
  const createHtml = ({ headExtra = "", body = "" } = {}) => `<!doctype html>
<html lang="en">
  <head>
  <meta name="google-site-verification" content="wZyx1oCrTEmoYmgbJ-39kcx1Mu2rY-IvS0drjGC_Bmk" />
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${SITE_TITLE}</title>
    <meta name="description" content="${SITE_DESCRIPTION}" />
    <meta name="author" content="${SITE_NAME}" />
    <meta name="keywords" content="Myo Jet Aung, Full-Stack Developer Yangon, React Developer Myanmar, IT Executive, Web Developer Myanmar, Portfolio" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link rel="canonical" href="${SITE_URL}/" />
    <meta name="referrer" content="strict-origin-when-cross-origin" />
    <meta http-equiv="Content-Security-Policy" content="${CSP_META}" />
    <meta http-equiv="Permissions-Policy" content="camera=(), microphone=(), geolocation=(), payment=(), usb=()" />
    <meta http-equiv="X-Content-Type-Options" content="nosniff" />
    <meta name="theme-color" content="#08060b" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:site_name" content="${SITE_NAME}" />
    <meta property="og:title" content="${SITE_NAME} — Full-Stack Developer &amp; IT Executive" />
    <meta property="og:description" content="${SITE_DESCRIPTION}" />
    <meta property="og:url" content="${SITE_URL}/" />
    <meta property="og:image" content="${SITE_URL}/og-image.png" />
    <meta property="og:image:secure_url" content="${SITE_URL}/og-image.png" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${SITE_NAME} — Full-Stack Developer and IT Executive" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${SITE_NAME} — Full-Stack Developer &amp; IT Executive" />
    <meta name="twitter:description" content="${SITE_DESCRIPTION}" />
    <meta name="twitter:image" content="${SITE_URL}/og-image.png" />
    <meta name="twitter:image:alt" content="${SITE_NAME} — Full-Stack Developer and IT Executive" />
    <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
    <link rel="alternate" type="application/rss+xml" title="${SITE_NAME} Portfolio Updates" href="/rss.xml" />
    <link rel="shortcut icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <script type="application/ld+json">${jsonLd}</script>${headExtra}
  </head>
  <body>
    <div id="root">${body}</div>
  </body>
</html>`;

  let prerenderedHtml = null;

  async function getPrerenderedHtml() {
    if (prerenderedHtml !== null) return prerenderedHtml;

    // Render the real React app to static HTML at build time so crawlers and
    // social previews see the full content even without executing JavaScript.
    const ssrServer = await createServer({
      configFile: false,
      plugins: [react()],
      server: { middlewareMode: true },
      appType: "custom",
      logLevel: "error",
    });

    try {
      const [{ default: React }, { renderToString }, { default: App }] =
        await Promise.all([
          import("react"),
          import("react-dom/server"),
          ssrServer.ssrLoadModule("/src/App.jsx"),
        ]);
      prerenderedHtml = renderToString(React.createElement(App));
    } catch (error) {
      console.warn(
        "Prerender skipped, falling back to client-only HTML:",
        error,
      );
      prerenderedHtml = "";
    } finally {
      await ssrServer.close();
    }

    return prerenderedHtml;
  }

  return {
    name: "virtual-document",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const pathname = (req.url || "/").split("?")[0];
        if (pathname !== "/" && pathname !== "/index.html") {
          next();
          return;
        }

        const transformed = await server.transformIndexHtml(
          req.url || "/",
          createHtml({
            headExtra:
              '\n    <link rel="stylesheet" href="/src/style.css" />\n    <link rel="stylesheet" href="/src/portfolio.css" />',
          }).replace(
            "</body>",
            '    <script type="module" src="/src/main.jsx"></script>\n  </body>',
          ),
        );
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/html");
        res.end(transformed);
      });
    },
    async generateBundle(_options, bundle) {
      const entry = Object.values(bundle).find(
        (item) => item.type === "chunk" && item.isEntry,
      );
      if (!entry) return;

      const cssFiles = [
        ...new Set([
          ...(entry.viteMetadata?.importedCss || []),
          ...Object.keys(bundle).filter(
            (fileName) =>
              fileName.endsWith(".css") && bundle[fileName].type === "asset",
          ),
        ]),
      ];
      const cssLinks = cssFiles
        .map((fileName) => `    <link rel="stylesheet" href="/${fileName}" />`)
        .join("\n");
      const scripts = `    <script type="module" src="/${entry.fileName}"></script>`;
      const body = await getPrerenderedHtml();
      const document = createHtml({
        headExtra: `\n${cssLinks ? `\n${cssLinks}\n` : ""}`,
        body,
      }).replace("</body>", `${scripts}\n  </body>`);

      this.emitFile({
        type: "asset",
        fileName: "index.html",
        source: document,
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), apiDevPlugin(), virtualDocumentPlugin()],
  build: {
    rollupOptions: {
      input: "src/main.jsx",
    },
  },
  server: {
    headers: {
      "Content-Security-Policy": CSP_BASE.replace(
        "script-src 'self'",
        "script-src 'self' 'unsafe-eval'",
      ).replace("connect-src 'self'", "connect-src 'self' ws: wss:"),
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Permissions-Policy":
        "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
      "X-Frame-Options": "DENY",
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Resource-Policy": "same-origin",
    },
  },
  preview: {
    headers: {
      "Content-Security-Policy": CSP_BASE,
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Permissions-Policy":
        "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
      "X-Frame-Options": "DENY",
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Resource-Policy": "same-origin",
    },
  },
});
