import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import pkg from "../package.json";
import RobotChatbot from "./RobotChatbot.jsx";
import Snowfall from "./Snowfall.jsx";
import { TECH_DETAILS } from "./techDetails.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import LoadingScreen from "./LoadingScreen.jsx";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Code2,
  Database,
  FileSpreadsheet,
  Globe,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  ServerCog,
  Send,
  Tag,
  User,
  Users,
  Workflow,
  Wrench,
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
  siTelegram,
  siVercel,
  siViber,
  siVite,
} from "simple-icons";

const projects = [
  {
    name: "Zentry Gaming Experience",
    kind: "Published website",
    description:
      "A cinematic landing page for a connected gaming universe, introducing its metagame concept, game worlds, and community through immersive visuals.",
    stack: ["React", "Tailwind CSS", "JavaScript"],
    visual: "gaming",
    url: "https://gaming-website-sand-five.vercel.app/",
  },
  {
    name: "FootBuzz",
    kind: "Live football dashboard",
    description:
      "Follow football matches, scores, and league standings in one place with a dedicated match center for the latest action.",
    stack: ["React", "Tailwind CSS", "Football data API"],
    visual: "footbuzz",
    url: "https://footbuzz-omega.vercel.app/",
  },
  {
    name: "Stella's To-Do-Lists",
    kind: "Published productivity app",
    description:
      "A simple shared daily task list with account sign-in and an installable app experience to help keep everyday tasks organized.",
    stack: ["React", "Supabase", "Progressive Web App"],
    visual: "todo",
    url: "https://to-do-list-zeta-khaki.vercel.app/",
  },
  {
    name: "HRMS & Employee Management",
    kind: "System design",
    description:
      "Employee records and monthly payroll workflows, with attendance-device integration considerations.",
    stack: ["React", "Node.js", "Express", "MySQL"],
    visual: "hrms",
  },
  {
    name: "KPI Tracker",
    kind: "Workflow system",
    description:
      "Monthly performance evaluation for Admin, HR, Manager, and Employee roles, with submission and review stages.",
    stack: ["React", "Vite", "Tailwind CSS", "Express", "MySQL"],
    visual: "kpi",
  },
  {
    name: "IT Asset Inventory & QR",
    kind: "Web system",
    description:
      "Planning an asset workflow to track assigned devices, departments, specifications, and QR identifiers.",
    stack: ["Web development", "Database design", "GitHub"],
    visual: "assets",
  },
];

const experience = [
  {
    role: "IT Executive",
    company: "Myanmar Shining Star Company",
    period: "Current",
    description:
      "Coordinate daily IT operations across company computers, networks, and servers. Support planning, upgrades, budgets, security, access controls, backups, and recovery planning.",
  },
  {
    role: "IT Support Specialist",
    company: "HEXT",
    period: "",
    description:
      "Resolve hardware, software, and network requests; maintain company devices and accounts; troubleshoot Wi-Fi, switches, and VPN; and install system and application updates.",
  },
  {
    role: "Video Editor",
    company: "Freelance",
    period: "",
    description:
      "Edit client videos with thoughtful pacing, audio synchronization, color correction, motion graphics, titles, and transitions.",
  },
];

const navigation = [
  ["01", "Home", "home"],
  ["02", "Featured", "featured"],
  ["03", "About", "about"],
  ["04", "Services", "services"],
  ["05", "Skills", "skills"],
  ["06", "Experience", "experience"],
  ["07", "Projects", "projects"],
  ["08", "Education", "education"],
  ["09", "Contact", "contact"],
];

const heroTechnologyIcons = [
  { icon: siJavascript, left: "14%", top: "20%", delay: "-1.2s" },
  { icon: siReact, left: "78%", top: "33%", delay: "-2.8s" },
  { icon: siHtml5, left: "7%", top: "57%", delay: "-0.6s" },
  { icon: siCss, left: "72%", top: "78%", delay: "-3.4s" },
  { icon: siNodedotjs, left: "22%", top: "82%", delay: "-2s" },
  { icon: siPython, left: "78%", top: "17%", delay: "-4.2s" },
  { icon: siMysql, left: "78%", top: "63%", delay: "-1.8s" },
  { icon: siVite, left: "49%", top: "9%", delay: "-3s" },
];

function ContactIcon({ type }) {
  const icons = { location: MapPin, email: Mail, phone: Phone };
  const Icon = icons[type];

  return (
    <Icon className="size-[18px] shrink-0 text-[var(--accent-bright)]" aria-hidden="true" />
  );
}

function BrandIcon({ icon, className = "size-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      role="img"
      aria-hidden="true"
    >
      <path fill="currentColor" d={icon.path} />
    </svg>
  );
}

function useActiveSection() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const documentBottom = document.documentElement.scrollHeight;
        if (window.scrollY + window.innerHeight >= documentBottom - 2) {
          setActiveSection("contact");
          return;
        }

        const activationLine = window.innerHeight * 0.42;
        let currentSection = "home";

        navigation.forEach(([, , target]) => {
          const section = document.getElementById(target);
          if (section && section.getBoundingClientRect().top <= activationLine) {
            currentSection = target;
          }
        });

        setActiveSection(currentSection);
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return activeSection;
}

function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const updateProgress = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const isAtBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const progress =
        scrollableHeight > 0
          ? (window.scrollY / scrollableHeight) * 100
          : 100;

      setScrollProgress(
        isAtBottom ? 100 : Math.min(100, Math.max(0, progress)),
      );
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ width: `${scrollProgress}%` }} />
      </div>
      <nav className="navbar" aria-label="Main navigation">
        <div className="primary-nav">
          {navigation.map(([, label, target]) => (
            <a
              href={`#${target}`}
              key={target}
              onClick={closeMenu}
              aria-current={activeSection === target ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </div>
        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen
            ? <X className="size-5" aria-hidden="true" />
            : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </nav>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="menu-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio navigation"
            onClick={closeMenu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.nav
              className="menu-panel"
              id="site-menu"
              aria-label="Portfolio navigation"
              onClick={(event) => event.stopPropagation()}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <div className="menu-panel-heading">
                <span>Navigate</span>
                <button type="button" onClick={closeMenu} aria-label="Close menu">
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>
              {navigation.map(([, label, target], index) => (
                <motion.a
                  href={`#${target}`}
                  key={target}
                  onClick={closeMenu}
                  aria-current={activeSection === target ? "location" : undefined}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.035, duration: 0.18 }}
                >
                  {label}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </motion.a>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function PageIndicator({ activeSection }) {
  return (
    <nav className="page-indicator" aria-label="Page sections">
      {navigation.map(([number, label, target]) => (
        <a
          href={`#${target}`}
          key={target}
          aria-label={`${number} ${label}`}
          aria-current={activeSection === target ? "location" : undefined}
          title={label}
        >
          {number}
          <span className="page-indicator-label" aria-hidden="true">{label}</span>
        </a>
      ))}
    </nav>
  );
}

function Hero() {
  const [typedRole, setTypedRole] = useState("");

  useEffect(() => {
    const role = "Full-Stack Developer";
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTypedRole(role.slice(0, index));
      if (index >= role.length) window.clearInterval(timer);
    }, 90);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero page-width" id="home">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.1 }}
      >
        <p className="hero-kicker"><i /> Hello, I’m</p>
        <h1>Myo Jet Aung</h1>
        <h2 className="role-line">
          <span>{typedRole}</span><i aria-hidden="true" />
        </h2>
        <p className="hero-description">
          I build practical web experiences and useful systems, combining
          full-stack development with hands-on IT operations experience.
        </p>
        <div className="hero-note">
          <span className="hero-note-label">MY APPROACH</span>
          <p>Start with the real problem. Build something people can actually use.</p>
        </div>
        <div className="hero-actions">
          <a className="button button-red" href="#projects">
            <ArrowUpRight className="size-4" aria-hidden="true" /> Explore my work
          </a>
          <a className="button button-outline" href="mailto:zmyujatawng@gmail.com">
            <Mail className="size-4" aria-hidden="true" /> Get in touch
          </a>
        </div>
        <div className="hero-connect">
          <span className="connect-label">CONNECT</span>
          <a href="mailto:zmyujatawng@gmail.com" aria-label="Email Myo Jet Aung">
            <Mail className="size-4" aria-hidden="true" />
          </a>
          <a href="tel:+959673636576" aria-label="Call Myo Jet Aung">
            <Phone className="size-4" aria-hidden="true" />
          </a>
          <a
            href="https://t.me/jetjetofficial2"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message Myo Jet Aung on Telegram"
            title="Telegram"
          >
            <BrandIcon icon={siTelegram} />
          </a>
          <a
            href="viber://chat?number=%2B959673636576"
            aria-label="Message Myo Jet Aung on Viber"
            title="Viber · @Jetjet187"
          >
            <BrandIcon icon={siViber} />
          </a>
          <span className="connect-location"><ContactIcon type="location" /> Yangon, Myanmar</span>
        </div>
      </motion.div>
      <motion.div
        className="hero-aside"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.75, delay: 0.25 }}
      >
        <span className="hero-watermark" aria-hidden="true">M.</span>
        <div className="portrait-glow" aria-hidden="true" />
        <img
          className="hero-portrait"
          src="/profile-cutout.png"
          alt="Portrait of Myo Jet Aung"
        />
        <div className="floating-tech-logos" aria-hidden="true">
          {heroTechnologyIcons.map(({ icon, left, top, delay }) => (
            <span
              className="floating-tech-logo"
              key={icon.title}
              style={{
                "--float-left": left,
                "--float-top": top,
                "--float-delay": delay,
                "--icon-color": `#${icon.hex}`,
              }}
            >
              <span className="floating-tech-logo-face">
                <BrandIcon icon={icon} className="size-5" />
              </span>
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function ProjectVisual({ type }) {
  return (
    <div className={`project-visual visual-${type}`} aria-hidden="true">
      {type === "gaming" && (
        <div className="gaming-preview">
          <span>WELCOME TO ZENTRY</span>
          <strong>ENTER THE<br />METAGAME</strong>
          <b>DISCOVER THE PLAY ECONOMY <ArrowUpRight aria-hidden="true" /></b>
        </div>
      )}
      {type === "footbuzz" && (
        <div className="footbuzz-preview">
          <div className="footbuzz-preview-heading"><span>FOOTBUZZ</span><b>LIVE MATCH CENTER</b></div>
          <div className="footbuzz-match"><span><i />MATCHES</span><strong>LIVE SCORES</strong><ArrowRight aria-hidden="true" /></div>
          <div className="footbuzz-standings"><span>LEAGUE</span><span>STANDINGS</span><i /></div>
        </div>
      )}
      {type === "todo" && (
        <div className="todo-preview">
          <div><span>STELLA'S</span><strong>TO-DO-LISTS</strong></div>
          <i className="todo-check is-checked" /><span className="todo-line" />
          <i className="todo-check" /><span className="todo-line short" />
          <i className="todo-check" /><span className="todo-line" />
          <small>YOUR DAY, IN ONE PLACE</small>
        </div>
      )}
      {type === "hrms" && <div className="mini-dashboard"><div className="mini-sidebar" /><div className="mini-content"><i /><i /><i /><b /><b /></div></div>}
      {type === "kpi" && <><div className="metric-card"><small>TEAM PERFORMANCE</small><strong>82<span>%</span></strong><i /></div><div className="chart-bars"><b /><b /><b /><b /><b /><b /></div></>}
      {type === "assets" && <><div className="qr-card"><div className="qr-code">▦</div><span>ASSET #0048</span></div><div className="asset-chip">SCAN TO VIEW <b>↗</b></div></>}
    </div>
  );
}

function SectionHeading({ number, label, title, description }) {
  return (
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5 }}
    >
      <p className="section-kicker"><span>{number}</span>{label}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </motion.div>
  );
}

function RevealCard({ className, children, delay = 0 }) {
  return (
    <motion.article
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay }}
    >
      {children}
    </motion.article>
  );
}

function Featured() {
  const highlights = [
    {
      number: "01",
      label: "DEVELOPMENT",
      title: "From interface to data",
      description:
        "I work across React interfaces, application logic, APIs, and relational databases to connect the pieces of a web system.",
    },
    {
      number: "02",
      label: "PRACTICAL THINKING",
      title: "Built around real workflows",
      description:
        "My IT operations background helps me consider the people, devices, and everyday processes behind a technical problem.",
    },
    {
      number: "03",
      label: "PUBLISHED PROJECTS",
      title: "Ideas made useful",
      description:
        "From immersive gaming experiences to football updates and shared task lists, I build web projects around clear, everyday experiences.",
    },
  ];

  return (
    <section className="numbered-section section-band" id="featured" data-number="02">
      <div className="section-inner page-width" data-number="02">
        <SectionHeading
          number="02"
          label="Featured"
          title={<>Practical systems, <span>built with context.</span></>}
          description="A little about how I approach the work: understand the need, connect the technical pieces, and keep the result useful."
        />
        <div className="featured-grid">
          {highlights.map((item, index) => (
            <RevealCard className="featured-card" key={item.number} delay={index * 0.08}>
              <div className="featured-card-top">
                <span>{item.label}</span><b>{item.number}</b>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </RevealCard>
          ))}
        </div>
        <div className="featured-stack">
          <span>WEB</span><i />
          <span>React</span><span>APIs</span><span>Databases</span><span>IT operations</span>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      number: "01",
      label: "DEVELOPMENT",
      title: "Full-stack web development",
      description:
        "Responsive interfaces and practical web systems using React, Node.js, Express, and relational databases.",
      tags: ["React", "Node.js", "MySQL"],
    },
    {
      number: "02",
      label: "SYSTEMS",
      title: "Workflow-focused tools",
      description:
        "Thoughtful application structure for real tasks like employee management, performance tracking, and IT assets.",
      tags: ["Planning", "Data flows", "Usability"],
    },
    {
      number: "03",
      label: "IT OPERATIONS",
      title: "Technology with context",
      description:
        "Hands-on experience supporting computers, networks, servers, access, backups, and day-to-day IT needs.",
      tags: ["Troubleshooting", "Infrastructure", "Support"],
    },
  ];

  return (
    <section className="numbered-section section-band" id="services" data-number="04">
      <div className="section-inner page-width" data-number="04">
        <SectionHeading
          number="04"
          label="What I focus on"
          title={<>Ways I can <span>make a difference.</span></>}
          description="A mix of software development and hands-on IT experience."
        />
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = [Code2, Workflow, ServerCog][index];
            return (
              <RevealCard
                className="service-card"
                key={service.number}
                delay={index * 0.06}
              >
                <div className="service-card-heading">
                  <span className="service-icon" aria-hidden="true">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <p>{service.label}</p>
                    <h3>{service.title}</h3>
                  </div>
                  <b>{service.number}</b>
                </div>
                <p className="service-description">{service.description}</p>
                <div className="tag-list">
                  {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </RevealCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="numbered-section section-default" id="projects" data-number="07">
      <div className="section-inner page-width" data-number="07">
        <SectionHeading
          number="07"
          label="Projects"
          title={<>Ideas becoming <span>useful systems.</span></>}
          description="Published websites and applications, alongside system concepts still in development."
        />
        <div className="projects-grid">
          {projects.map((project, index) => (
            <RevealCard className="project-card" key={project.name} delay={index * 0.07}>
              <ProjectVisual type={project.visual} />
              <div className="project-copy">
                <div className="project-meta"><span>{project.kind}</span><span>0{index + 1}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                {project.url && (
                  <a
                    className="project-link"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit live project <ArrowUpRight aria-hidden="true" />
                  </a>
                )}
              </div>
            </RevealCard>
          ))}
        </div>
        <p className="project-disclaimer">Projects marked in development or system design are works in progress, not completed client products.</p>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="numbered-section section-band" id="experience" data-number="06">
      <div className="section-inner page-width" data-number="06">
        <SectionHeading
          number="06"
          label="Experience"
          title={<>Work shaped by <span>real-world support.</span></>}
          description="Roles across IT operations, user support, and creative work."
        />
      <div className="experience-list">
        {experience.map((item, index) => (
          <RevealCard className="experience-card" key={item.role} delay={index * 0.07}>
            <div className="experience-card-heading">
              <span className="experience-number">{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{item.role}</h3><p className="company">{item.company}</p></div>
              {item.period && <span className="experience-period">{item.period}</span>}
            </div>
            <p className="experience-description">{item.description}</p>
          </RevealCard>
        ))}
      </div>
      </div>
    </section>
  );
}

function VisitorCounter() {
  const [count, setCount] = useState(null);

  useEffect(() => {
    let active = true;
    const storageKey = "mja_portfolio_visitor_count";
    const countedKey = "mja_portfolio_counted";

    const updateLocalFallback = () => {
      try {
        const current = Number(window.localStorage.getItem(storageKey) || "1");
        const next = window.sessionStorage.getItem(countedKey) ? current : current + 1;
        window.localStorage.setItem(storageKey, String(next));
        window.sessionStorage.setItem(countedKey, "1");
        if (active) setCount(next);
      } catch {
        if (active) setCount(1);
      }
    };

    fetch("https://api.counterapi.dev/v1/myojetaung-portfolio/visits/up")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("failed"))))
      .then((data) => {
        if (active && typeof data?.count === "number") {
          setCount(data.count);
        } else {
          updateLocalFallback();
        }
      })
      .catch(updateLocalFallback);

    return () => {
      active = false;
    };
  }, []);

  return (
    <article className="visitor-stat-card" aria-live="polite">
      <div className="visitor-stat-top">
        <span className="visitor-stat-icon" aria-hidden="true">
          <Users className="size-6" />
        </span>
      </div>
      <p className="visitor-stat-label">VISITORS</p>
      <strong className="visitor-stat-value">
        {count === null ? "—" : count.toLocaleString()}
      </strong>
    </article>
  );
}

function About() {
  return (
    <section className="numbered-section section-band" id="about" data-number="03">
      <div className="section-inner page-width" data-number="03">
        <SectionHeading
          number="03"
          label="About"
          title={<>Technical curiosity.<br /><span>Practical thinking.</span></>}
        />
        <div className="about-bento">
          <article className="about-card about-card--lead">
            <div className="about-card-heading">
              <span className="service-icon" aria-hidden="true">M.</span>
              <div>
                <strong>Full-Stack Developer & AI Creator</strong>
                <span>Yangon, Myanmar</span>
              </div>
            </div>
            <p className="about-lead-text">
              I build clean web apps, APIs, and practical AI tools—backed by an
              IT support background focused on real workflows and reliable systems.
            </p>
            <div className="strengths">
              <span>Problem-solving</span><span>Communication</span><span>Teamwork</span>
              <span>Adaptability</span><span>Creativity</span><span>Organization</span>
            </div>
          </article>
          <div className="about-pillars">
            <div className="about-pillar">
              <Code2 className="about-pillar-icon" aria-hidden="true" />
              <div>
                <strong>Full-Stack Dev</strong>
                <span>React UIs, APIs &amp; databases</span>
              </div>
            </div>
            <div className="about-pillar">
              <ServerCog className="about-pillar-icon" aria-hidden="true" />
              <div>
                <strong>IT Operations</strong>
                <span>Systems, networks &amp; support</span>
              </div>
            </div>
            <div className="about-pillar">
              <Globe className="about-pillar-icon" aria-hidden="true" />
              <div>
                <strong>AI &amp; Web Tools</strong>
                <span>Practical everyday automation</span>
              </div>
            </div>
          </div>
        </div>
        <VisitorCounter />
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="numbered-section section-band" id="education" data-number="08">
      <div className="section-inner page-width" data-number="08">
        <SectionHeading
          number="08"
          label="Education"
          title={<>A foundation for <span>what’s next.</span></>}
          description="Learning and qualifications that continue to shape how I work."
        />
        <div className="education-grid">
          <RevealCard className="education-card">
            <EducationArtwork type="ged" />
            <div className="education-copy">
              <div className="education-card-heading">
                <span className="education-icon">01</span>
                <div>
                  <p>2022 — 2025</p>
                  <h3>GED Diploma</h3>
                </div>
              </div>
              <span>GED Program · SAMA Education Centre, Myitkyina</span>
              <p className="education-description">
                A high-school equivalency credential earned by passing four
                subject tests: language arts, mathematics, science, and social
                studies.
              </p>
            </div>
          </RevealCard>
          <RevealCard className="education-card" delay={0.08}>
            <EducationArtwork type="itpec" />
            <div className="education-copy">
              <div className="education-card-heading">
                <span className="education-icon">02</span>
                <div>
                  <p>Qualification</p>
                  <h3>ITPEC IP — Passed</h3>
                </div>
              </div>
              <span>IT Passport Examination</span>
              <p className="education-description">
                Demonstrates foundational knowledge of IT strategy, management,
                and technology, including security and networks.
              </p>
            </div>
          </RevealCard>
        </div>
      </div>
    </section>
  );
}

function EducationArtwork({ type }) {
  const isGed = type === "ged";

  return (
    <div
      className={`education-artwork education-artwork-${type}`}
      role="img"
      aria-label={
        isGed
          ? "Illustration of a diploma and graduation cap"
          : "Illustration of an IT passport exam on a computer"
      }
    >
      {isGed ? (
        <svg viewBox="0 0 640 260" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="ged-bg" x1="42" y1="20" x2="592" y2="252" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F5D7FF" />
              <stop offset=".52" stopColor="#E9DFFF" />
              <stop offset="1" stopColor="#C9F4EF" />
            </linearGradient>
            <linearGradient id="ged-paper" x1="195" y1="50" x2="474" y2="217" gradientUnits="userSpaceOnUse">
              <stop stopColor="white" />
              <stop offset="1" stopColor="#FFF6FC" />
            </linearGradient>
          </defs>
          <path fill="url(#ged-bg)" d="M0 0h640v260H0z" />
          <circle cx="552" cy="45" r="91" fill="#fff" fillOpacity=".25" />
          <circle cx="86" cy="224" r="115" fill="#D4B3F8" fillOpacity=".28" />
          <path d="M0 220c118-46 202-34 302 40H0v-40Z" fill="#fff" fillOpacity=".22" />
          <g transform="rotate(-4 336 135)">
            <rect x="181" y="46" width="292" height="172" rx="13" fill="#7853AF" fillOpacity=".18" />
            <rect x="172" y="37" width="292" height="172" rx="13" fill="url(#ged-paper)" />
            <path d="M193 58h250" stroke="#E9DDF3" strokeWidth="2" />
            <text x="199" y="83" fill="#9869C2" fontSize="10" fontWeight="700" letterSpacing="2">LEARNING MILESTONE</text>
            <text x="198" y="124" fill="#302548" fontSize="36" fontWeight="700" letterSpacing="-2">GED</text>
            <path d="M200 142h136M200 152h102" stroke="#D9D0E6" strokeWidth="4" strokeLinecap="round" />
            <circle cx="405" cy="145" r="27" fill="#F6E7F2" />
            <circle cx="405" cy="145" r="19" stroke="#D85CA3" strokeWidth="2" />
            <path d="m397 145 6 6 11-13" stroke="#A14AC0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M200 181c13-11 24-11 38 0 14-11 25-11 39 0" stroke="#B07CCB" strokeWidth="2" strokeLinecap="round" />
          </g>
          <g transform="translate(73 38) rotate(-9 52 30)">
            <path d="m7 24 45-20 46 20-46 21L7 24Z" fill="#6B4B9F" />
            <path d="M25 33v20c17 12 37 12 54 0V33L52 45 25 33Z" fill="#9D69C6" />
            <path d="M97 25v26" stroke="#6B4B9F" strokeWidth="4" strokeLinecap="round" />
            <circle cx="97" cy="55" r="5" fill="#E99B5D" />
          </g>
          <path d="M510 204h65" stroke="#8B61B5" strokeOpacity=".25" strokeWidth="2" strokeLinecap="round" />
          <circle cx="535" cy="77" r="4" fill="#F07CAB" />
          <circle cx="566" cy="105" r="3" fill="#8B61B5" fillOpacity=".55" />
        </svg>
      ) : (
        <svg viewBox="0 0 640 260" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="itpec-bg" x1="40" y1="12" x2="603" y2="255" gradientUnits="userSpaceOnUse">
              <stop stopColor="#D6F6F5" />
              <stop offset=".48" stopColor="#DDE8FF" />
              <stop offset="1" stopColor="#EEDCFF" />
            </linearGradient>
            <linearGradient id="itpec-screen" x1="205" y1="47" x2="442" y2="197" gradientUnits="userSpaceOnUse">
              <stop stopColor="#282B55" />
              <stop offset="1" stopColor="#514078" />
            </linearGradient>
          </defs>
          <path fill="url(#itpec-bg)" d="M0 0h640v260H0z" />
          <circle cx="77" cy="53" r="92" fill="#fff" fillOpacity=".35" />
          <circle cx="564" cy="222" r="128" fill="#C7B6F1" fillOpacity=".3" />
          <path d="M0 216c108-32 194-27 291 44H0v-44Z" fill="#fff" fillOpacity=".3" />
          <rect x="176" y="39" width="290" height="173" rx="14" fill="#33345F" fillOpacity=".16" />
          <rect x="168" y="31" width="290" height="173" rx="14" fill="#FDFBFF" />
          <rect x="181" y="44" width="264" height="139" rx="8" fill="url(#itpec-screen)" />
          <circle cx="314" cy="193" r="3" fill="#A99BCB" />
          <path d="M150 219h327l-22 14H172l-22-14Z" fill="#8175A5" />
          <path d="M191 61h67" stroke="#A59BBF" strokeWidth="4" strokeLinecap="round" />
          <text x="191" y="82" fill="#DCD6F1" fontSize="10" fontWeight="700" letterSpacing="1.5">IT PASSPORT</text>
          <path d="M194 96h89M194 106h58" stroke="#8E86AA" strokeWidth="3" strokeLinecap="round" />
          <rect x="194" y="124" width="81" height="37" rx="6" fill="#FFFFFF" fillOpacity=".1" />
          <path d="M204 148v-8l9-6 9 6v8h-18Z" stroke="#70D6CA" strokeWidth="2" strokeLinejoin="round" />
          <path d="M208 148v-6h10v6" stroke="#70D6CA" strokeWidth="2" />
          <path d="M232 139h31M232 147h23" stroke="#D4CDED" strokeWidth="2" strokeLinecap="round" />
          <path d="m369 76 35 13v27c0 25-16 39-35 49-19-10-35-24-35-49V89l35-13Z" fill="#8B5CC7" />
          <path d="m352 115 12 12 23-25" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="520" cy="65" r="25" fill="#fff" fillOpacity=".48" />
          <path d="m510 65 7 7 14-15" stroke="#7A55B0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="115" cy="178" r="5" fill="#70CFC4" />
          <circle cx="535" cy="145" r="4" fill="#E17CAF" />
        </svg>
      )}
      <span className="education-artwork-label" aria-hidden="true">
        {isGed ? "GENERAL EDUCATION" : "INFORMATION TECHNOLOGY"}
      </span>
    </div>
  );
}

function Skills() {
  const [selectedTech, setSelectedTech] = useState(null);

  useEffect(() => {
    document.body.classList.toggle("tech-modal-open", Boolean(selectedTech));
    return () => document.body.classList.remove("tech-modal-open");
  }, [selectedTech]);

  const technologies = [
    { name: "HTML5", logo: siHtml5 },
    { name: "CSS3", logo: siCss },
    { name: "JavaScript", logo: siJavascript },
    { name: "React.js", logo: siReact },
    { name: "Vite", logo: siVite },
    { name: "React Router", logo: siReactrouter },
    { name: "Tailwind CSS", logo: siTailwindcss },
    { name: "PWA", logo: siPwa },
    { name: "Node.js", logo: siNodedotjs },
    { name: "Express.js", logo: siExpress },
    { name: "Laravel", logo: siLaravel },
    { name: "REST API", lucide: Globe },
    { name: "MySQL", logo: siMysql },
    { name: "MongoDB", logo: siMongodb },
    { name: "Supabase", logo: siSupabase },
    { name: "Python", logo: siPython },
    { name: "PHP", logo: siPhp },
    { name: "GitHub", logo: siGithub },
    { name: "Vercel", logo: siVercel },
    { name: "Linux", logo: siLinux },
    { name: "Postman", logo: siPostman },
    { name: "PDF / Excel", lucide: FileSpreadsheet },
  ];
  const groups = [
    { title: "Frontend", description: "Interfaces and styling", technologies: technologies.slice(0, 8) },
    { title: "Backend & data", description: "Application logic and storage", technologies: technologies.slice(8, 17) },
    { title: "Tools & platforms", description: "Building and shipping", technologies: technologies.slice(17) },
  ];

  return (
    <section className="numbered-section section-band" id="skills" data-number="05">
      <div className="section-inner page-width" data-number="05">
        <SectionHeading
          number="05"
          label="Skills"
          title={<>Core stack and <span>everyday tools.</span></>}
          description="Technologies I work with across the frontend, backend, and the tools around them."
        />
        <div className="skills-grid">
          {groups.map((group, index) => {
            const Icon = [Code2, Database, Wrench][index];
            return (
              <RevealCard
                className="skill-group"
                key={group.title}
                delay={index * 0.07}
              >
                <div className="skill-group-heading">
                  <span className="service-icon" aria-hidden="true">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>
                  <b>{String(index + 1).padStart(2, "0")}</b>
                </div>
                <div className="skill-group-list">
                  {group.technologies.map(({ name, logo, lucide: LucideIcon }) => (
                    <button
                      type="button"
                      className="technology-chip technology-chip-btn"
                      key={name}
                      onClick={() => setSelectedTech({ name, logo, lucide: LucideIcon, details: TECH_DETAILS[name] })}
                    >
                      {LucideIcon ? (
                        <LucideIcon className="technology-logo technology-logo-lucide" aria-hidden="true" />
                      ) : (
                        <svg
                          className="technology-logo"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          style={{
                            color: ["0A0A0A", "181717", "000000"].includes(logo.hex.toUpperCase())
                              ? "#f3f4f8"
                              : `#${logo.hex}`,
                          }}
                        >
                          <path d={logo.path} />
                        </svg>
                      )}
                      {name}
                    </button>
                  ))}
                </div>
              </RevealCard>
            );
          })}
        </div>
      </div>
      <AnimatePresence>
        {selectedTech && (
          <motion.div
            className="tech-page-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedTech.name} learning guide`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTech(null)}
          >
            <motion.article
              className="tech-page-card"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="tech-page-top">
                <button
                  type="button"
                  className="tech-page-back"
                  onClick={() => setSelectedTech(null)}
                >
                  ← Back to Skills
                </button>
                <button
                  type="button"
                  className="tech-page-close"
                  onClick={() => setSelectedTech(null)}
                  aria-label="Close"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>
              <div className="tech-page-header">
                <span className="service-icon" aria-hidden="true">
                  {selectedTech.lucide ? (
                    <selectedTech.lucide className="size-6" />
                  ) : (
                    <svg viewBox="0 0 24 24" className="size-6" fill="currentColor">
                      <path d={selectedTech.logo.path} />
                    </svg>
                  )}
                </span>
                <div>
                  <span className="tech-page-kicker">{selectedTech.details?.category || "Technology"}</span>
                  <h2>{selectedTech.name}</h2>
                </div>
              </div>
              <p className="tech-page-summary">{selectedTech.details?.summary}</p>
              <div className="tech-page-grid">
                <div className="tech-page-box">
                  <h3>What it's used for</h3>
                  <ul>
                    {selectedTech.details?.usedFor.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="tech-page-box">
                  <h3>Key concepts to learn</h3>
                  <ul>
                    {selectedTech.details?.concepts.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              {selectedTech.details?.code && (
                <div className="tech-page-code">
                  <span>Quick Example</span>
                  <pre><code>{selectedTech.details.code}</code></pre>
                </div>
              )}
              {selectedTech.details?.docs && (
                <a
                  className="button button-red tech-page-docs"
                  href={selectedTech.details.docs}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Official {selectedTech.name} Docs <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [messageLength, setMessageLength] = useState(0);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setSending(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });

      const raw = await response.text();
      let result = null;
      if (raw) {
        try {
          result = JSON.parse(raw);
        } catch {
          result = null;
        }
      }

      if (!response.ok) {
        const message =
          (result && typeof result.error === "string" && result.error) ||
          (response.status === 404
            ? "Message service is unavailable right now. Please email me directly."
            : "Unable to send your message. Please try again.");
        throw new Error(message);
      }

      form.reset();
      setMessageLength(0);
      setStatus({
        type: "success",
        message:
          (result && typeof result.message === "string" && result.message) ||
          "Thanks for reaching out. Your message has been sent.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to send your message. Please try again.",
      });
    } finally {
      setSending(false);
    }
  }

  function buildMessengerMessage(form) {
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const reason = String(data.get("reason") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!message) {
      setStatus({
        type: "error",
        message: "Please write your message or idea first.",
      });
      return null;
    }

    const lines = ["Hi Myo Jet Aung! (Sent from your Portfolio Website)"];
    if (name) lines.push(`Name: ${name}`);
    if (email) lines.push(`Email: ${email}`);
    if (reason) lines.push(`Topic: ${reason}`);
    lines.push("", message);
    return lines.join("\n");
  }

  function handleSendTelegram(event) {
    const form = event.currentTarget.form;
    if (!form) return;
    const text = buildMessengerMessage(form);
    if (!text) return;

    const url = `https://t.me/jetjetofficial2?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus({
      type: "success",
      message: "Opening Telegram with your message ready to send.",
    });
  }

  async function handleSendViber(event) {
    const form = event.currentTarget.form;
    if (!form) return;
    const text = buildMessengerMessage(form);
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      setStatus({
        type: "success",
        message: "Message copied with your website tag! Paste it in Viber to send.",
      });
    } catch {
      setStatus({
        type: "success",
        message: "Opening Viber. Mention you came from the portfolio website!",
      });
    }

    window.location.href = "viber://chat?number=%2B959673636576";
  }

  return (
    <section className="numbered-section contact-section" id="contact" data-number="09">
      <div className="page-width contact-inner" data-number="09">
        <SectionHeading
          number="09"
          label="Contact"
          title={<>Let’s talk about <span>your next idea.</span></>}
          description="Have a project in mind, a question, or just want to connect? Send me a message."
        />
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-fields">
            <label className="contact-field">
              <span className="contact-field-label">Your name</span>
              <span className="contact-field-control">
                <User className="contact-field-icon" aria-hidden="true" />
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="John Doe"
                  maxLength="100"
                  required
                />
              </span>
            </label>
            <label className="contact-field">
              <span className="contact-field-label">Your email</span>
              <span className="contact-field-control">
                <Mail className="contact-field-icon" aria-hidden="true" />
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="john@example.com"
                  maxLength="254"
                  required
                />
              </span>
            </label>
            <label className="contact-field contact-form-reason">
              <span className="contact-field-label">What would you like to talk about?</span>
              <span className="contact-field-control contact-field-control--select">
                <Tag className="contact-field-icon" aria-hidden="true" />
                <select name="reason" defaultValue="" required>
                  <option value="" disabled>Select a reason</option>
                  <option value="Project inquiry">Project inquiry</option>
                  <option value="Collaboration">Collaboration</option>
                  <option value="Question">Question</option>
                  <option value="Other">Other</option>
                </select>
                <ChevronDown className="contact-field-chevron" aria-hidden="true" />
              </span>
            </label>
            <label className="contact-field contact-form-message">
              <span className="contact-field-label-row">
                <span className="contact-field-label">Your message</span>
                <span className="contact-field-counter" aria-hidden="true">
                  {messageLength} / 5000
                </span>
              </span>
              <span className="contact-field-control contact-field-control--textarea">
                <MessageSquare className="contact-field-icon" aria-hidden="true" />
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Tell me about your project, timeline, or question..."
                  maxLength="5000"
                  onChange={(event) => setMessageLength(event.target.value.length)}
                  required
                />
              </span>
            </label>
          </div>
          <div className="contact-form-submit">
            <div className="contact-submit-actions">
              <button className="button button-red" type="submit" disabled={sending}>
                <Send className="size-4" aria-hidden="true" />
                {sending ? "Sending..." : "Send message"}
              </button>
              <button
                className="button button-outline button-telegram"
                type="button"
                onClick={handleSendTelegram}
              >
                <BrandIcon icon={siTelegram} className="size-4" />
                Send via Telegram
              </button>
              <button
                className="button button-outline button-viber"
                type="button"
                onClick={handleSendViber}
              >
                <BrandIcon icon={siViber} className="size-4" />
                Send via Viber
              </button>
            </div>
            <p className="contact-form-status" role="status" aria-live="polite" data-status={status.type}>
              {status.message}
            </p>
          </div>
        </form>
        <div className="contact-bottom">
          <a href="mailto:zmyujatawng@gmail.com"><ContactIcon type="email" />zmyujatawng@gmail.com</a>
          <a href="tel:+959673636576"><ContactIcon type="phone" />+959 673 636 576</a>
          <a
            href="https://t.me/jetjetofficial2"
            target="_blank"
            rel="noopener noreferrer"
          >
            <BrandIcon icon={siTelegram} /> Telegram
          </a>
          <a href="viber://chat?number=%2B959673636576">
            <BrandIcon icon={siViber} /> Viber · @Jetjet187
          </a>
          <span><ContactIcon type="location" />Yangon, Myanmar</span>
        </div>
      </div>
    </section>
  );
}

const HOLIDAY_LIGHTS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  color: ["red", "gold", "green", "ice"][i % 4],
  delay: `${(i * 0.28).toFixed(2)}s`,
}));

export default function App() {
  const activeSection = useActiveSection();

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(".hero-portrait", {
        y: -10,
        duration: 2.8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    });

    return () => ctx.revert();
  }, []);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 1800;
    const start = performance.now();
    let frameId = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (pct < 100) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setLoading(false), 180);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    if (!loading) {
      document.body.style.overflow = "";
      return undefined;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [loading]);

  return (
    <MotionConfig reducedMotion="user">
    <>
      <AnimatePresence>
        {loading && <LoadingScreen progress={progress} />}
      </AnimatePresence>
      <div className="christmas-lights" aria-hidden="true">
        {HOLIDAY_LIGHTS.map((bulb) => (
          <span
            key={bulb.id}
            className={`light-bulb is-${bulb.color}`}
            style={{ animationDelay: bulb.delay }}
          />
        ))}
      </div>
      <Snowfall />
      <Navbar activeSection={activeSection} />
      <PageIndicator activeSection={activeSection} />
      <main>
        <Hero />
        <Featured />
        <About />
        <Services />
        <Skills />
        <Experience />
        <Work />
        <Education />
        <Contact />
      </main>
      <footer className="site-footer page-width">
        <p>
          © {new Date().getFullYear()} Myo Jet Aung
          <span className="site-version" aria-label={`Website version ${pkg.version}`}>
            v{pkg.version}
          </span>
        </p>
        <nav className="footer-links" aria-label="Quick links">
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </footer>
      <RobotChatbot />
      <Analytics />
    </>
    </MotionConfig>
  );
}
