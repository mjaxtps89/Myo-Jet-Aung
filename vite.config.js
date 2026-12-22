import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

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

function contactApiDevPlugin() {
  return {
    name: "contact-api-dev",
    apply: "serve",
    configureServer(server) {
      loadEnvFile(path.resolve(server.config.root, ".env"));
      server.middlewares.use(async (req, res, next) => {
        const pathname = (req.url || "/").split("?")[0];
        if (pathname !== "/api/contact") {
          next();
          return;
        }

        try {
          const mod = await server.ssrLoadModule("/api/contact.js");
          const handler = mod.default;
          if (typeof handler !== "function") {
            throw new Error("api/contact.js does not export a default handler");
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
          res.end(JSON.stringify({ error: "Local contact API failed. Check the dev server terminal." }));
        }
      });
    },
  };
}

function virtualDocumentPlugin() {
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Portfolio of Myo Jet Aung, Full-Stack Developer and AI Creator." />
    <meta name="referrer" content="strict-origin-when-cross-origin" />
    <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests" />
    <meta http-equiv="Permissions-Policy" content="camera=(), microphone=(), geolocation=(), payment=(), usb=()" />
    <meta http-equiv="X-Content-Type-Options" content="nosniff" />
    <meta name="theme-color" content="#0e0e10" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <title>Myo Jet Aung — Developer Portfolio</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`;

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
          html.replace("</body>", '    <script type="module" src="/src/main.jsx"></script>\n  </body>'),
        );
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/html");
        res.end(transformed);
      });
    },
    generateBundle(_options, bundle) {
      const entry = Object.values(bundle).find(
        (item) => item.type === "chunk" && item.isEntry,
      );
      if (!entry) return;

      const cssFiles = [
        ...new Set([
          ...(entry.viteMetadata?.importedCss || []),
          ...Object.keys(bundle).filter(
            (fileName) =>
              fileName.endsWith(".css") &&
              bundle[fileName].type === "asset",
          ),
        ]),
      ];
      const cssLinks = cssFiles
        .map((fileName) => `    <link rel="stylesheet" href="/${fileName}" />`)
        .join("\n");
      const scripts = `    <script type="module" src="/${entry.fileName}"></script>`;
      const document = html
        .replace("</head>", `${cssLinks ? `\n${cssLinks}\n` : ""}  </head>`)
        .replace("</body>", `${scripts}\n  </body>`);

      this.emitFile({
        type: "asset",
        fileName: "index.html",
        source: document,
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), contactApiDevPlugin(), virtualDocumentPlugin()],
  build: {
    rollupOptions: {
      input: "src/main.jsx",
    },
  },
  server: {
    headers: {
      "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' ws: wss:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'; upgrade-insecure-requests",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
      "X-Frame-Options": "DENY",
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Resource-Policy": "same-origin",
    },
  },
  preview: {
    headers: {
      "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'; upgrade-insecure-requests",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
      "X-Frame-Options": "DENY",
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Resource-Policy": "same-origin",
    },
  },
});
