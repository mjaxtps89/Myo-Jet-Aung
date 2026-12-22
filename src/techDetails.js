export const TECH_DETAILS = {
  HTML5: {
    category: "Frontend",
    summary: "The standard markup language that structures every webpage with semantic elements, forms, media, and accessibility.",
    usedFor: ["Page structure & layout", "SEO & semantic markup", "Forms & accessibility", "Audio, video & canvas"],
    concepts: ["Semantic tags (<header>, <main>, <article>)", "Accessibility (ARIA roles & alt text)", "Meta tags & Open Graph", "Form validation"],
    code: `<article class="card">
  <h2>Hello World</h2>
  <p>Semantic HTML is easy to read.</p>
</article>`,
    docs: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  },
  CSS3: {
    category: "Frontend",
    summary: "Stylesheets that control visual design, responsive layouts, animations, and themes across desktop and mobile devices.",
    usedFor: ["Responsive grid & flexbox layouts", "Themes & CSS variables", "Hover effects & keyframe animations", "Mobile-first design"],
    concepts: ["Flexbox & CSS Grid", "Media queries & clamp()", "Custom properties (--var)", "Transitions & keyframes"],
    code: `.card {
  display: grid;
  gap: 1rem;
  border-radius: 16px;
}`,
    docs: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  },
  JavaScript: {
    category: "Frontend",
    summary: "The core programming language of the web that adds interactivity, dynamic data fetching, and application logic.",
    usedFor: ["Interactive UI behavior", "API calls with fetch/async-await", "State & data manipulation", "Full-stack apps with Node.js"],
    concepts: ["ES6+ (let/const, arrow functions, modules)", "Promises & async/await", "Array methods (.map, .filter, .reduce)", "DOM events & closures"],
    code: `const greet = (name) => \`Hello, \${name}!\`;
console.log(greet("Visitor"));`,
    docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  "React.js": {
    category: "Frontend",
    summary: "A component-based JavaScript library for building fast, reusable, and interactive user interfaces.",
    usedFor: ["Single-page applications (SPAs)", "Reusable UI components", "Dashboards & interactive apps", "Mobile-ready web apps"],
    concepts: ["Components & JSX", "Props & useState / useEffect hooks", "Conditional rendering & lists", "State lifting & composition"],
    code: `function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>;
}`,
    docs: "https://react.dev/",
  },
  Vite: {
    category: "Frontend",
    summary: "A next-generation frontend build tool offering instant dev server startup and lightning-fast production bundles.",
    usedFor: ["Modern React/Vue development", "Hot Module Replacement (HMR)", "Optimized production builds", "Plugin ecosystem"],
    concepts: ["Native ES modules in dev", "Rollup-based production bundling", "Environment variables (import.meta.env)", "vite.config.js"],
    code: `npm create vite@latest my-app -- --template react
npm run dev`,
    docs: "https://vite.dev/",
  },
  "React Router": {
    category: "Frontend",
    summary: "The standard routing library for React apps, enabling multi-page navigation without full browser reloads.",
    usedFor: ["Multi-page SPAs", "Dynamic URL parameters", "Protected/authenticated routes", "Nested layouts"],
    concepts: ["<BrowserRouter>, <Routes>, <Route>", "<Link> & useNavigate()", "URL params with useParams()", "Fallback 404 routes"],
    code: `<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/projects/:id" element={<ProjectDetail />} />
</Routes>`,
    docs: "https://reactrouter.com/",
  },
  "Tailwind CSS": {
    category: "Frontend",
    summary: "A utility-first CSS framework for rapidly building custom, responsive interfaces directly in your markup.",
    usedFor: ["Rapid UI prototyping", "Consistent spacing & color scales", "Responsive breakpoints (sm:, md:, lg:)", "Dark mode styling"],
    concepts: ["Utility classes (flex, p-4, gap-2)", "Responsive prefixes", "State variants (hover:, focus:)", "Theme customization"],
    code: `<button className="rounded-lg bg-white px-4 py-2 font-semibold text-black hover:bg-neutral-200">
  Get Started
</button>`,
    docs: "https://tailwindcss.com/docs",
  },
  PWA: {
    category: "Frontend",
    summary: "Progressive Web Apps combine web reach with app-like features: installability, offline caching, and fast startup.",
    usedFor: ["Installable web apps on phone/desktop", "Offline-capable experiences", "App-like standalone window", "Faster repeat visits"],
    concepts: ["Web App Manifest (site.webmanifest)", "Service Worker lifecycle", "Cache strategies", "HTTPS requirement"],
    code: `if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js");
}`,
    docs: "https://web.dev/explore/progressive-web-apps",
  },
  "Node.js": {
    category: "Backend & data",
    summary: "A JavaScript runtime built on Chrome's V8 engine that lets you run JS on servers, APIs, and CLI tools.",
    usedFor: ["REST APIs & backend services", "Real-time apps & automation", "Database integrations", "Build tooling"],
    concepts: ["Event loop & non-blocking I/O", "npm packages & modules", "HTTP servers & streams", "Environment config (.env)"],
    code: `import http from "node:http";
http.createServer((req, res) => {
  res.end("Hello from Node.js!");
}).listen(3000);`,
    docs: "https://nodejs.org/docs/",
  },
  "Express.js": {
    category: "Backend & data",
    summary: "A minimal, flexible Node.js web framework for building RESTful APIs and server-side applications.",
    usedFor: ["REST API endpoints", "Middleware pipelines", "Auth & validation routes", "Serving frontend builds"],
    concepts: ["Routing (app.get, app.post)", "Middleware (req, res, next)", "JSON body parsing", "Error handling"],
    code: `app.get("/api/hello", (req, res) => {
  res.json({ message: "Welcome!" });
});`,
    docs: "https://expressjs.com/",
  },
  Laravel: {
    category: "Backend & data",
    summary: "A clean, expressive PHP web framework with built-in routing, ORM, authentication, and Blade templating.",
    usedFor: ["Business web applications", "Admin dashboards & CRUD apps", "API backends", "Database migrations"],
    concepts: ["MVC architecture", "Eloquent ORM", "Artisan CLI", "Routes & Controllers"],
    code: `Route::get('/hello', function () {
  return ['message' => 'Hello Laravel'];
});`,
    docs: "https://laravel.com/docs",
  },
  "REST API": {
    category: "Backend & data",
    summary: "An architectural style for connecting frontends and backends over HTTP using standard methods and JSON data.",
    usedFor: ["Frontend-to-backend communication", "Third-party integrations", "Mobile & web shared APIs", "CRUD operations"],
    concepts: ["HTTP methods (GET, POST, PUT, DELETE)", "Status codes (200, 201, 400, 404, 500)", "JSON payloads", "Auth headers & tokens"],
    code: `const res = await fetch("/api/projects");
const projects = await res.json();`,
    docs: "https://restfulapi.net/",
  },
  MySQL: {
    category: "Backend & data",
    summary: "One of the most popular open-source relational databases for structured data, transactions, and reliable storage.",
    usedFor: ["User accounts & HRMS records", "Relational business workflows", "Reporting & queries", "Structured web app storage"],
    concepts: ["Tables, primary & foreign keys", "SELECT, INSERT, UPDATE, DELETE", "JOIN queries & indexes", "Schema normalization"],
    code: `SELECT name, role FROM employees
WHERE active = 1
ORDER BY name ASC;`,
    docs: "https://dev.mysql.com/doc/",
  },
  MongoDB: {
    category: "Backend & data",
    summary: "A flexible NoSQL document database that stores data as JSON-like documents, great for evolving schemas.",
    usedFor: ["Flexible data models", "Content & catalog storage", "Rapid prototyping", "Cloud apps with Atlas"],
    concepts: ["Collections & documents", "CRUD operations", "Aggregation pipelines", "Indexes"],
    code: `db.projects.find({ status: "live" });`,
    docs: "https://www.mongodb.com/docs/",
  },
  Supabase: {
    category: "Backend & data",
    summary: "An open-source Firebase alternative providing Postgres database, authentication, storage, and real-time APIs.",
    usedFor: ["Fast full-stack apps", "User sign-in & auth", "Cloud Postgres storage", "Real-time updates"],
    concepts: ["Supabase client SDK", "Row Level Security (RLS)", "Auth sessions", "Auto-generated APIs"],
    code: `const { data } = await supabase.from("tasks").select("*");`,
    docs: "https://supabase.com/docs",
  },
  Python: {
    category: "Backend & data",
    summary: "A clean, readable programming language widely used for automation, scripting, backend APIs, and AI.",
    usedFor: ["Automation scripts", "Data processing", "Backend web services", "AI & machine learning"],
    concepts: ["Clean indentation syntax", "Lists, dicts & comprehensions", "Functions & modules", "Virtual environments (venv)"],
    code: `def greet(name):
    return f"Hello, {name}!"

print(greet("World"))`,
    docs: "https://docs.python.org/3/",
  },
  PHP: {
    category: "Backend & data",
    summary: "A widely used server-side scripting language powering millions of websites, CMS platforms, and Laravel apps.",
    usedFor: ["Server-rendered websites", "API backends", "WordPress & Laravel projects", "Form & database processing"],
    concepts: ["Variables ($var) & arrays", "Functions & OOP classes", "PDO / MySQL connections", "Composer packages"],
    code: `<?php
echo "Hello, " . htmlspecialchars("World");`,
    docs: "https://www.php.net/docs.php",
  },
  GitHub: {
    category: "Tools & platforms",
    summary: "A cloud platform for version control, code collaboration, pull requests, and automated deployments.",
    usedFor: ["Version control with Git", "Team collaboration & reviews", "Portfolio code hosting", "CI/CD pipelines"],
    concepts: ["git add, commit, push, pull", "Branches & Pull Requests", "Issues & README docs", "GitHub Actions"],
    code: `git add .
git commit -m "Update portfolio"
git push origin master`,
    docs: "https://docs.github.com/",
  },
  Vercel: {
    category: "Tools & platforms",
    summary: "A modern cloud platform for deploying frontend apps, serverless functions, and analytics globally.",
    usedFor: ["Instant preview & production deploys", "Automatic Git integration", "Serverless API routes", "Web Analytics"],
    concepts: ["Git push to deploy", "Environment variables", "Custom domains & HTTPS", "Edge caching"],
    code: `npm run build
# Push to GitHub → Vercel deploys automatically`,
    docs: "https://vercel.com/docs",
  },
  Linux: {
    category: "Tools & platforms",
    summary: "An open-source operating system powering most web servers, cloud containers, and IT infrastructure.",
    usedFor: ["Server administration", "Networking & firewall management", "Shell scripting & automation", "Backups & monitoring"],
    concepts: ["CLI commands (ls, cd, grep, chmod)", "SSH remote access", "Systemd services", "Package managers (apt)"],
    code: `ls -la
sudo systemctl status nginx`,
    docs: "https://linuxjourney.com/",
  },
  Postman: {
    category: "Tools & platforms",
    summary: "An API platform for designing, testing, debugging, and documenting HTTP endpoints.",
    usedFor: ["Testing REST APIs", "Inspecting JSON responses", "Saving API collections", "Checking auth headers"],
    concepts: ["GET/POST/PUT/DELETE requests", "Headers & Authorization", "Environments & variables", "Status codes & response times"],
    code: `GET https://portfolio-mjaxtps89.vercel.app/rss.xml
Status: 200 OK`,
    docs: "https://learning.postman.com/docs/",
  },
  "PDF / Excel": {
    category: "Tools & platforms",
    summary: "Document and spreadsheet automation for generating reports, exports, invoices, and structured business data.",
    usedFor: ["Payroll & HR reports", "IT asset inventory exports", "Data summaries & charts", "Printable PDF documents"],
    concepts: ["CSV / XLSX export", "Formulas & pivot summaries", "Structured templates", "Automated reporting"],
    code: `=SUM(B2:B20)   // Total column values
=COUNTIF(C2:C20, "Active")`,
    docs: "https://support.microsoft.com/excel",
  },
};
