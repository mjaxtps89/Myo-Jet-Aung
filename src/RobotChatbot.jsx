import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Send,
  X,
  Sparkles,
  RotateCcw,
  Copy,
  Check,
  Mail,
  ExternalLink,
  ArrowDownRight,
} from "lucide-react";
import * as THREE from "three";
import { TECH_DETAILS } from "./techDetails.js";
import { toTechSlug } from "./TechDetailPage.jsx";

const EMAIL = "zmyujatawng@gmail.com";
const TELEGRAM_URL = "https://t.me/jetjetofficial2";
const VIBER_URL = "viber://chat?number=%2B959673636576";
const PHONE_URL = "tel:+959673636576";

const QUICK_PROMPTS = [
  "Hire / Work together",
  "Show his projects",
  "What are his skills?",
  "How to contact him?",
];

const INITIAL_MESSAGE = {
  role: "bot",
  text: "Hi! I'm **Jet's 3D assistant**. Ask me anything about **Myo Jet Aung**, his projects, skills, or availability for your next project.",
  actions: [
    { label: "View Projects", type: "scroll", target: "projects" },
    { label: "Contact Jet", type: "scroll", target: "contact" },
  ],
};

function getBotReply(rawInput) {
  const q = rawInput.toLowerCase().trim();

  if (!q) {
    return {
      text: "Ask me anything about Myo Jet Aung, his skills, projects, experience, education, or how to work together!",
    };
  }

  if (q === "/clear" || q === "clear chat" || q === "reset chat") {
    return {
      text: "Click the **Reset** button at the top right of this chat window to clear the conversation.",
    };
  }

  if (q === "/help" || q === "help") {
    return {
      text: [
        "Here are some quick commands & topics you can try:",
        "• **projects** — Explore Myo Jet Aung's featured builds",
        "• **skills** — See his frontend, backend & tools stack",
        "• **hire** — Availability & collaboration details",
        "• **contact** — Email, phone, Telegram & Viber",
        "• **Ask about any tool** (e.g. *React*, *Python*, *HTML5*, *Supabase*) to jump straight to its guide page!",
      ].join("\n"),
      actions: [
        { label: "Projects", type: "prompt", value: "Show his projects" },
        { label: "Skills", type: "prompt", value: "What are his skills?" },
        { label: "Contact", type: "prompt", value: "How to contact him?" },
      ],
    };
  }

  const matchedTech = Object.entries(TECH_DETAILS).find(([techName]) => {
    const lower = techName.toLowerCase();
    const base = lower.replace(/\.js$/, "").replace(/5$|3$/, "");
    return q.includes(lower) || (base.length >= 3 && new RegExp(`\\b${base}\\b`).test(q));
  });

  if (matchedTech && !/(project|portfolio|work|skill|stack|all)/.test(q)) {
    const [techName, detail] = matchedTech;
    return {
      text: [
        `**${techName}** *(${detail.category})*`,
        detail.summary,
        `Used for: ${detail.usedFor.slice(0, 3).join(", ")}.`,
      ].join("\n"),
      actions: [
        { label: `Open ${techName} Guide`, type: "navigate", href: `/tech/${toTechSlug(techName)}` },
        { label: "Official Docs", type: "link", href: detail.docs, external: true },
        { label: "All Skills", type: "scroll", target: "skills" },
      ],
    };
  }

  if (/\b(hi|hello|hey|mingalaba|greetings|yo)\b/.test(q)) {
    return {
      text: "Hey there! 👋 I'm Jet's portfolio assistant. How can I help you today? You can ask about **hiring**, **projects**, **skills**, **experience**, or **contact info**.",
      actions: [
        { label: "Hire / Work together", type: "prompt", value: "Hire / Work together" },
        { label: "Show his projects", type: "prompt", value: "Show his projects" },
      ],
    };
  }

  if (/(hire|work together|freelance|available|availability|price|rate|quote|project idea|build my|need a website|collaborate)/.test(q)) {
    return {
      text: [
        "**Yes — Myo Jet Aung is open for new projects and collaborations!**",
        "He can help you build:",
        "• **Responsive websites & web apps** (React, Tailwind CSS, Vite)",
        "• **Full-stack workflow systems** (Node.js, Express, MySQL, Supabase)",
        "• **IT operations & technical consulting**",
        "Reach out via Email or Telegram with your idea to get started!",
      ].join("\n"),
      actions: [
        { label: "Email Jet", type: "link", href: `mailto:${EMAIL}` },
        { label: "Copy Email", type: "copy", value: EMAIL },
        { label: "Telegram", type: "link", href: TELEGRAM_URL, external: true },
        { label: "Go to Contact", type: "scroll", target: "contact" },
      ],
    };
  }

  if (/(contact|email|mail|phone|call|telegram|viber|reach|message)/.test(q)) {
    return {
      text: [
        "You can reach **Myo Jet Aung** directly via:",
        `• **Email:** ${EMAIL}`,
        "• **Phone:** +95 9 673 636 576",
        "• **Telegram:** @jetjetofficial2",
        "• **Viber:** @Jetjet187",
        "• **Location:** Yangon, Myanmar",
      ].join("\n"),
      actions: [
        { label: "Copy Email", type: "copy", value: EMAIL },
        { label: "Email", type: "link", href: `mailto:${EMAIL}` },
        { label: "Call", type: "link", href: PHONE_URL },
        { label: "Telegram", type: "link", href: TELEGRAM_URL, external: true },
        { label: "Viber", type: "link", href: VIBER_URL },
      ],
    };
  }

  if (/(project|portfolio|work|app|website|zentry|footbuzz|todo|to-do|hrms|kpi|asset|qr|demo)/.test(q)) {
    return {
      text: [
        "Here are **Myo Jet Aung's featured projects**:",
        "• **Zentry Gaming Experience** — Cinematic gaming universe landing page (React, Tailwind CSS, JS).",
        "• **FootBuzz** — Live football match & standings dashboard (React, Tailwind CSS, Football API).",
        "• **Stella's To-Do-Lists** — Shared daily task list PWA with auth (React, Supabase).",
        "• **HRMS & Employee Management** — Payroll & attendance workflow design (React, Node.js, Express, MySQL).",
        "• **KPI Tracker** — Multi-role monthly evaluation system (React, Vite, Express, MySQL).",
        "• **IT Asset Inventory & QR** — Device & QR tracking workflow concept.",
      ].join("\n"),
      actions: [
        { label: "Jump to Projects", type: "scroll", target: "projects" },
        { label: "Zentry Live", type: "link", href: "https://gaming-website-sand-five.vercel.app/", external: true },
        { label: "FootBuzz Live", type: "link", href: "https://footbuzz-omega.vercel.app/", external: true },
        { label: "To-Do PWA", type: "link", href: "https://to-do-list-zeta-khaki.vercel.app/", external: true },
      ],
    };
  }

  if (/(skill|tech|stack|language|framework|tool|database|know|use)/.test(q)) {
    return {
      text: [
        "His core **skills & tech stack** include:",
        "• **Frontend:** React, Vite, Tailwind CSS, HTML5, CSS3, JavaScript, PWA, React Router",
        "• **Backend:** Node.js, Express, PHP, Laravel, Python",
        "• **Databases & Services:** MySQL, MongoDB, Supabase, Postman, GitHub, Vercel",
        "• **IT Operations:** Linux, networking, servers, Wi-Fi/VPN, backups, access control, troubleshooting",
      ].join("\n"),
      actions: [
        { label: "Jump to Skills", type: "scroll", target: "skills" },
      ],
    };
  }

  if (/(experience|job|career|company|hext|shining star|video|editor|history)/.test(q)) {
    return {
      text: [
        "**Work Experience:**",
        "• **IT Executive** — Myanmar Shining Star Company (Current): Daily IT operations, servers, networks, security, backups, and upgrades.",
        "• **IT Support Specialist** — HEXT: Hardware/software/network support, Wi-Fi, switches, VPN, and device maintenance.",
        "• **Video Editor** — Freelance: Pacing, audio sync, color correction, motion graphics, and titles.",
      ].join("\n"),
      actions: [
        { label: "Jump to Experience", type: "scroll", target: "experience" },
      ],
    };
  }

  if (/(education|study|school|ged|itpec|exam|certificate|diploma|qualif)/.test(q)) {
    return {
      text: [
        "**Education & Qualifications:**",
        "• **GED Diploma** (2022–2025) — SAMA Education Centre, Myitkyina.",
        "• **ITPEC IP — Passed** — IT Passport Examination covering IT strategy, management, security, and networks.",
      ].join("\n"),
      actions: [
        { label: "Jump to Education", type: "scroll", target: "education" },
      ],
    };
  }

  if (/(service|offer|focus|help|do for|build)/.test(q)) {
    return {
      text: [
        "He focuses on three main areas:",
        "• **Full-stack web development** — Responsive UIs & practical systems (React, Node.js, Express, MySQL).",
        "• **Workflow-focused tools** — Employee management, KPI tracking, and IT asset workflows.",
        "• **IT operations** — Hands-on support for computers, networks, servers, backups, and infrastructure.",
      ].join("\n"),
      actions: [
        { label: "Jump to Services", type: "scroll", target: "services" },
        { label: "Hire / Work together", type: "prompt", value: "Hire / Work together" },
      ],
    };
  }

  if (/(who|about|bio|background|name|live|location|myanmar|yangon|approach)/.test(q)) {
    return {
      text: "I represent **Myo Jet Aung**, a **Full-Stack Developer & AI Creator** based in **Yangon, Myanmar**. He combines hands-on IT operations experience with full-stack web development to build practical, real-world systems. His approach: *Start with the real problem. Build something people can actually use.*",
      actions: [
        { label: "Jump to About", type: "scroll", target: "about" },
        { label: "How to contact him?", type: "prompt", value: "How to contact him?" },
      ],
    };
  }

  if (/(thank|thanks|thx|cool|awesome|nice)/.test(q)) {
    return {
      text: "You're welcome! Let me know if you want to explore his projects or get in touch.",
    };
  }

  return {
    text: `I'm not sure about that one yet, but you can ask me about **hiring**, **projects**, **skills**, **experience**, **education**, or **contact info** — or reach Jet directly at **${EMAIL}**.`,
    actions: [
      { label: "Copy Email", type: "copy", value: EMAIL },
      { label: "Go to Contact", type: "scroll", target: "contact" },
    ],
  };
}

function renderMessageText(text) {
  return text.split("\n").map((line, i) => {
    const parts = line.split(/(\*\*.*?\*\*|\*.*?\*)/g);
    return (
      <p key={i} style={{ margin: i === 0 ? 0 : "6px 0 0", lineHeight: 1.55 }}>
        {parts.map((part, j) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return <strong key={j} style={{ color: "#ffffff", fontWeight: 700 }}>{part.slice(2, -2)}</strong>;
          }
          if (part.startsWith("*") && part.endsWith("*")) {
            return <em key={j} style={{ color: "#e5e5e5" }}>{part.slice(1, -1)}</em>;
          }
          return part;
        })}
      </p>
    );
  });
}

function RobotCanvas({ isOpen, isHovered }) {
  const mountRef = useRef(null);
  const stateRef = useRef({ isOpen, isHovered, mx: 0, my: 0 });

  useEffect(() => {
    stateRef.current.isOpen = isOpen;
    stateRef.current.isHovered = isHovered;
  }, [isOpen, isHovered]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const width = 92;
    const height = 92;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 4.15);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4d4d4, 0.85);
    rimLight.position.set(-4, 2, -3);
    scene.add(rimLight);

    const whiteShell = new THREE.MeshStandardMaterial({
      color: 0xf5f5f5,
      roughness: 0.25,
      metalness: 0.35,
    });
    const darkMetal = new THREE.MeshStandardMaterial({
      color: 0x171717,
      roughness: 0.35,
      metalness: 0.7,
    });
    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x050505,
      roughness: 0.08,
      metalness: 0.9,
    });
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const santaRed = new THREE.MeshStandardMaterial({
      color: 0xd92b3a,
      roughness: 0.55,
      metalness: 0.08,
    });
    const santaFur = new THREE.MeshStandardMaterial({
      color: 0xfff8f0,
      roughness: 0.92,
      metalness: 0.02,
    });
    const beltLeather = new THREE.MeshStandardMaterial({
      color: 0x121212,
      roughness: 0.45,
      metalness: 0.25,
    });
    const goldBuckle = new THREE.MeshStandardMaterial({
      color: 0xe5b84b,
      roughness: 0.28,
      metalness: 0.85,
    });

    const robot = new THREE.Group();
    scene.add(robot);

    const head = new THREE.Group();
    head.position.y = 0.22;
    robot.add(head);

    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(1.36, 1.04, 1.02), whiteShell);
    head.add(headMesh);

    const topBevel = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.24, 20), whiteShell);
    topBevel.rotation.z = Math.PI / 2;
    topBevel.position.set(0, 0.22, 0);
    topBevel.scale.set(0.55, 1, 1);
    head.add(topBevel);

    const visor = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.6, 0.14), visorMat);
    visor.position.set(0, 0.02, 0.48);
    head.add(visor);

    const eyeGeo = new THREE.CapsuleGeometry(0.085, 0.12, 8, 12);
    const leftEye = new THREE.Mesh(eyeGeo, glowMat);
    leftEye.position.set(-0.26, 0.04, 0.57);
    const rightEye = new THREE.Mesh(eyeGeo, glowMat);
    rightEye.position.set(0.26, 0.04, 0.57);
    head.add(leftEye, rightEye);

    const earGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.18, 20);
    const leftEar = new THREE.Mesh(earGeo, darkMetal);
    leftEar.rotation.z = Math.PI / 2;
    leftEar.position.set(-0.74, 0.02, 0);
    const rightEar = new THREE.Mesh(earGeo, darkMetal);
    rightEar.rotation.z = Math.PI / 2;
    rightEar.position.set(0.74, 0.02, 0);
    head.add(leftEar, rightEar);

    // Santa hat on top of head
    const hatGroup = new THREE.Group();
    hatGroup.position.set(0, 0.54, 0.02);
    head.add(hatGroup);

    const hatBrim = new THREE.Mesh(
      new THREE.TorusGeometry(0.56, 0.14, 12, 24),
      santaFur,
    );
    hatBrim.rotation.x = Math.PI / 2;
    hatBrim.scale.set(1.18, 0.94, 0.95);
    hatBrim.position.set(0, 0.04, 0);
    hatGroup.add(hatBrim);

    const hatCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.54, 0.92, 20),
      santaRed,
    );
    hatCone.position.set(-0.08, 0.46, -0.04);
    hatCone.rotation.z = 0.22;
    hatCone.rotation.x = -0.1;
    hatGroup.add(hatCone);

    const pomPom = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 16, 16),
      santaFur,
    );
    pomPom.position.set(-0.22, 0.9, -0.09);
    hatGroup.add(pomPom);

    // Santa suit torso / collar / belt
    const furCollar = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.09, 10, 20),
      santaFur,
    );
    furCollar.rotation.x = Math.PI / 2;
    furCollar.scale.set(1.25, 0.9, 1);
    furCollar.position.set(0, -0.44, 0);
    robot.add(furCollar);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.5, 0.72), santaRed);
    torso.position.set(0, -0.7, 0);
    robot.add(torso);

    const frontTrim = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.52, 0.08),
      santaFur,
    );
    frontTrim.position.set(0, -0.7, 0.35);
    robot.add(frontTrim);

    const belt = new THREE.Mesh(
      new THREE.BoxGeometry(1.06, 0.11, 0.76),
      beltLeather,
    );
    belt.position.set(0, -0.78, 0);
    robot.add(belt);

    const buckle = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.16, 0.08),
      goldBuckle,
    );
    buckle.position.set(0, -0.78, 0.37);
    robot.add(buckle);

    const buckleInner = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.08, 0.09),
      beltLeather,
    );
    buckleInner.position.set(0, -0.78, 0.37);
    robot.add(buckleInner);

    // Reuse pomPom as the pulsing festive tip reference
    const tip = pomPom;

    const onMouseMove = (event) => {
      const rect = mount.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = (event.clientX - centerX) / Math.max(window.innerWidth * 0.5, 1);
      const dy = (event.clientY - centerY) / Math.max(window.innerHeight * 0.5, 1);
      stateRef.current.mx = Math.max(-1, Math.min(1, dx));
      stateRef.current.my = Math.max(-1, Math.min(1, dy));
    };
    window.addEventListener("pointermove", onMouseMove, { passive: true });

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const { isHovered: hovered, mx, my } = stateRef.current;

      robot.position.y = Math.sin(t * 2.1) * 0.08 + (hovered ? 0.06 : 0);

      const targetRotY = mx * 0.65;
      const targetRotX = my * 0.4;
      head.rotation.y += (targetRotY - head.rotation.y) * 0.12;
      head.rotation.x += (targetRotX - head.rotation.x) * 0.12;
      robot.rotation.y += (mx * 0.18 - robot.rotation.y) * 0.06;

      const blinkCycle = t % 4.2;
      const eyeScaleY = blinkCycle > 4.02 ? 0.15 : 1;
      leftEye.scale.y += (eyeScaleY - leftEye.scale.y) * 0.35;
      rightEye.scale.y += (eyeScaleY - rightEye.scale.y) * 0.35;

      const pulse = 0.92 + Math.sin(t * 3.5) * 0.12;
      tip.scale.setScalar(pulse);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onMouseMove);
      renderer.dispose();
      whiteShell.dispose();
      darkMetal.dispose();
      visorMat.dispose();
      glowMat.dispose();
      santaRed.dispose();
      santaFur.dispose();
      beltLeather.dispose();
      goldBuckle.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="robot-canvas-wrap" aria-hidden="true" />;
}

export default function RobotChatbot() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const endRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, typing]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setTyping(true);

    timerRef.current = window.setTimeout(() => {
      const reply = getBotReply(trimmed);
      setMessages((prev) => [...prev, { role: "bot", ...reply }]);
      setTyping(false);
    }, 420);
  };

  const resetChat = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setTyping(false);
    setMessages([INITIAL_MESSAGE]);
  };

  const handleAction = async (action, key) => {
    if (action.type === "prompt") {
      sendMessage(action.value);
      return;
    }
    if (action.type === "scroll") {
      const el = document.getElementById(action.target);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.innerWidth <= 680) setOpen(false);
      return;
    }
    if (action.type === "navigate") {
      window.history.pushState({}, "", action.href);
      window.dispatchEvent(new PopStateEvent("popstate"));
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (window.innerWidth <= 680) setOpen(false);
      return;
    }
    if (action.type === "copy") {
      try {
        await navigator.clipboard.writeText(action.value);
        setCopiedKey(key);
        window.setTimeout(() => setCopiedKey(null), 1800);
      } catch {
        // Clipboard unavailable
      }
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="robot-chatbot">
      <AnimatePresence>
        {open && (
          <motion.section
            className="robot-chat-panel"
            aria-label="Portfolio assistant chat"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            <header className="robot-chat-header">
              <div className="robot-chat-title">
                <span className="robot-status-dot" aria-hidden="true" />
                <div>
                  <strong>Jet Assistant</strong>
                  <span>Online · Usually replies instantly</span>
                </div>
              </div>
              <div className="robot-header-actions">
                <button
                  type="button"
                  className="robot-chat-close"
                  onClick={resetChat}
                  aria-label="Reset conversation"
                  title="Reset chat"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="robot-chat-close"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  title="Close"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
            </header>

            <div className="robot-chat-messages">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`robot-chat-bubble ${msg.role === "user" ? "is-user" : "is-bot"}`}
                >
                  {renderMessageText(msg.text)}
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="robot-action-row">
                      {msg.actions.map((action, aIdx) => {
                        const actionKey = `${idx}-${aIdx}`;
                        if (action.type === "link") {
                          return (
                            <a
                              key={actionKey}
                              className="robot-action-btn"
                              href={action.href}
                              target={action.external ? "_blank" : undefined}
                              rel={action.external ? "noopener noreferrer" : undefined}
                            >
                              {action.href.startsWith("mailto:")
                                ? <Mail className="size-3" aria-hidden="true" />
                                : <ExternalLink className="size-3" aria-hidden="true" />}
                              {action.label}
                            </a>
                          );
                        }
                        if (action.type === "copy") {
                          const isCopied = copiedKey === actionKey;
                          return (
                            <button
                              key={actionKey}
                              type="button"
                              className="robot-action-btn"
                              onClick={() => handleAction(action, actionKey)}
                            >
                              {isCopied
                                ? <Check className="size-3" aria-hidden="true" />
                                : <Copy className="size-3" aria-hidden="true" />}
                              {isCopied ? "Copied!" : action.label}
                            </button>
                          );
                        }
                        return (
                          <button
                            key={actionKey}
                            type="button"
                            className="robot-action-btn"
                            onClick={() => handleAction(action, actionKey)}
                          >
                            <ArrowDownRight className="size-3" aria-hidden="true" />
                            {action.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
              {typing && (
                <div className="robot-chat-bubble is-bot robot-typing" aria-label="Assistant is typing">
                  <span />
                  <span />
                  <span />
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="robot-quick-prompts">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                >
                  <Sparkles className="size-3" aria-hidden="true" />
                  {prompt}
                </button>
              ))}
            </div>

            <form className="robot-chat-form" onSubmit={handleSubmit}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, or hiring..."
                aria-label="Ask the portfolio assistant"
              />
              <button type="submit" aria-label="Send message">
                <Send className="size-4" aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        className="robot-launcher"
        onClick={() => setOpen((prev) => !prev)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={open ? "Close 3D robot assistant" : "Open 3D robot assistant"}
        aria-expanded={open}
      >
        <RobotCanvas isOpen={open} isHovered={hovered} />
        {!open && <span className="robot-launcher-badge">Ask me</span>}
      </button>
    </div>
  );
}
