import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Code2,
  FileSpreadsheet,
  Menu,
  X,
} from "lucide-react";
import {
  siCss,
  siExpress,
  siGithub,
  siHtml5,
  siJavascript,
  siLaravel,
  siLinux,
  siMongodb,
  siMysql,
  siNodedotjs,
  siPhp,
  siPostman,
  siPwa,
  siPython,
  siReact,
  siReactrouter,
  siSupabase,
  siTailwindcss,
  siVercel,
  siVite,
} from "simple-icons";
import { TECH_DETAILS } from "./techDetails.js";

const TECH_LOGOS = {
  HTML5: { logo: siHtml5 },
  CSS3: { logo: siCss },
  JavaScript: { logo: siJavascript },
  "React.js": { logo: siReact },
  Vite: { logo: siVite },
  "React Router": { logo: siReactrouter },
  "Tailwind CSS": { logo: siTailwindcss },
  PWA: { logo: siPwa },
  "Node.js": { logo: siNodedotjs },
  "Express.js": { logo: siExpress },
  Laravel: { logo: siLaravel },
  "REST API": { lucide: Code2 },
  MySQL: { logo: siMysql },
  MongoDB: { logo: siMongodb },
  Supabase: { logo: siSupabase },
  Python: { logo: siPython },
  PHP: { logo: siPhp },
  GitHub: { logo: siGithub },
  Vercel: { logo: siVercel },
  Linux: { logo: siLinux },
  Postman: { logo: siPostman },
  "PDF / Excel": { lucide: FileSpreadsheet },
};

const DARK_HEXES = new Set(["0A0A0A", "181717", "000000"]);

const TOKEN_PATTERN =
  /(\/\/[^\n]*|#[^\n]*|<!--[\s\S]*?-->|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|<\/?[a-zA-Z][\w-]*|\/>|>|\b(?:const|let|var|function|return|import|export|from|if|else|await|async|def|print|echo|Route|GET|WHERE|SELECT|FROM|ORDER|BY|ASC|sudo|git|npm|ls)\b|\b\d+(?:\.\d+)?\b|[a-zA-Z-]+(?=\s*[:=]))/g;

const KEYWORDS = new Set([
  "const",
  "let",
  "var",
  "function",
  "return",
  "import",
  "export",
  "from",
  "if",
  "else",
  "await",
  "async",
  "def",
  "print",
  "echo",
  "Route",
  "GET",
  "WHERE",
  "SELECT",
  "FROM",
  "ORDER",
  "BY",
  "ASC",
  "sudo",
  "git",
  "npm",
  "ls",
]);

function getTokenClass(token) {
  if (token.startsWith("//") || token.startsWith("#") || token.startsWith("<!--")) {
    return "tok-comment";
  }
  if (token.startsWith('"') || token.startsWith("'") || token.startsWith("`")) {
    return "tok-string";
  }
  if (token.startsWith("<") || token === ">" || token === "/>") {
    return "tok-tag";
  }
  if (KEYWORDS.has(token)) {
    return "tok-keyword";
  }
  if (/^\d+(?:\.\d+)?$/.test(token)) {
    return "tok-number";
  }
  return "tok-attr";
}

function HighlightedCode({ code }) {
  const parts = [];
  let lastIndex = 0;
  TOKEN_PATTERN.lastIndex = 0;
  let match;

  while ((match = TOKEN_PATTERN.exec(code)) !== null) {
    if (match.index > lastIndex) {
      parts.push(code.slice(lastIndex, match.index));
    }
    const token = match[0];
    parts.push(
      <span key={match.index} className={getTokenClass(token)}>
        {token}
      </span>,
    );
    lastIndex = match.index + token.length;
  }

  if (lastIndex < code.length) {
    parts.push(code.slice(lastIndex));
  }

  return <code>{parts}</code>;
}

function TechLogo({ name, size = "sm" }) {
  const entry = TECH_LOGOS[name];
  if (!entry) return <Code2 className={`tech-logo-svg is-${size}`} aria-hidden="true" />;
  if (entry.lucide) {
    const Icon = entry.lucide;
    return <Icon className={`tech-logo-svg is-${size}`} aria-hidden="true" />;
  }
  const color = DARK_HEXES.has(entry.logo.hex.toUpperCase())
    ? "#f3f4f8"
    : `#${entry.logo.hex}`;
  return (
    <svg
      className={`tech-logo-svg is-${size}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ fill: color, color }}
    >
      <path d={entry.logo.path} />
    </svg>
  );
}

export function toTechSlug(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function findTechBySlug(slug) {
  return Object.entries(TECH_DETAILS).find(([name]) => toTechSlug(name) === slug) || null;
}

function getGroupedTechs() {
  const groups = new Map();
  for (const [name, detail] of Object.entries(TECH_DETAILS)) {
    const list = groups.get(detail.category) || [];
    list.push(name);
    groups.set(detail.category, list);
  }
  return Array.from(groups.entries());
}

const GROUPED_TECHS = getGroupedTechs();

export default function TechDetailPage({ slug, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const entry = findTechBySlug(slug);

  const handleLinkClick = (event, path) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    setMenuOpen(false);
    onNavigate(path);
  };

  const menuBar = (currentName) => (
    <div className="tech-topbar">
      <a
        href="/#skills"
        className="tech-back-link"
        onClick={(event) => handleLinkClick(event, "/#skills")}
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to skills
      </a>
      <button
        type="button"
        className="tech-menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="tech-explorer-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
        {menuOpen ? "Close menu" : "Explore tools"}
      </button>
    </div>
  );

  const explorerMenu = (currentName) =>
    menuOpen ? (
      <nav id="tech-explorer-menu" className="tech-explorer-menu" aria-label="All tools and languages">
        {GROUPED_TECHS.map(([category, names]) => (
          <div className="tech-explorer-group" key={category}>
            <h3>{category}</h3>
            <div className="tech-explorer-links">
              {names.map((item) => {
                const href = `/tech/${toTechSlug(item)}`;
                const isActive = item === currentName;
                return (
                  <a
                    key={item}
                    href={href}
                    className={`technology-chip technology-chip-link${isActive ? " is-active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(event) => handleLinkClick(event, href)}
                  >
                    <TechLogo name={item} size="sm" />
                    {item}
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    ) : null;

  if (!entry) {
    return (
      <main className="tech-detail-page page-width">
        {menuBar("")}
        {explorerMenu("")}
        <div className="tech-detail-card">
          <p className="tech-detail-category">Not found</p>
          <h1>Technology page not found</h1>
          <p className="tech-detail-summary">
            Pick one of the technologies below to read about how it works and what it is used for.
          </p>
          <div className="tech-other-list">
            {Object.keys(TECH_DETAILS).map((name) => {
              const href = `/tech/${toTechSlug(name)}`;
              return (
                <a
                  key={name}
                  href={href}
                  className="technology-chip technology-chip-link"
                  onClick={(event) => handleLinkClick(event, href)}
                >
                  <TechLogo name={name} size="sm" />
                  {name}
                </a>
              );
            })}
          </div>
        </div>
      </main>
    );
  }

  const [name, detail] = entry;

  return (
    <main className="tech-detail-page page-width">
      {menuBar(name)}
      {explorerMenu(name)}

      <article className="tech-detail-card">
        <div className="tech-detail-header">
          <div className="tech-detail-logo-wrap" aria-hidden="true">
            <TechLogo name={name} size="lg" />
          </div>
          <div>
            <p className="tech-detail-category">{detail.category}</p>
            <h1>{name}</h1>
          </div>
        </div>
        <p className="tech-detail-summary">{detail.summary}</p>

        <div className="tech-detail-grid">
          <section className="tech-detail-panel">
            <h2>
              <CheckCircle2 className="size-4" aria-hidden="true" />
              What it is used for
            </h2>
            <ul>
              {detail.usedFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="tech-detail-panel">
            <h2>
              <BookOpen className="size-4" aria-hidden="true" />
              Key concepts
            </h2>
            <ul>
              {detail.concepts.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="tech-detail-code">
          <h2>
            <Code2 className="size-4" aria-hidden="true" />
            Example
          </h2>
          <pre className="tech-code-block">
            <HighlightedCode code={detail.code} />
          </pre>
        </section>

        <div className="tech-detail-actions">
          <a
            href={detail.docs}
            target="_blank"
            rel="noopener noreferrer"
            className="tech-docs-link"
          >
            Official documentation
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </article>
    </main>
  );
}
