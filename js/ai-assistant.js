/* =============================================================
   Irfan Ali — Portfolio AI Assistant ("Ask Irfan AI")
   A self-contained, zero-dependency chat widget.

   - Injects its own styles, button and chat panel.
   - Answers questions about Irfan from the KNOWLEDGE base below
     using lightweight intent + keyword matching (no backend, no API key).
   - To upgrade to a real LLM later, replace generateReply() with a
     fetch() call to your backend and keep the rest of the UI as-is.
   ============================================================= */
(function () {
  "use strict";

  /* ---------- 1. Knowledge base (single source of truth) ---------- */
  const PROFILE = {
    name: "Irfan Ali",
    role: "Software Engineer (SDE 2) at Neutrinos",
    location: "Kondotty, Malappuram, Kerala, India",
    email: "irfu3844@gmail.com",
    phone: "+91 9207038838",
    github: "https://github.com/irfanali0660",
    linkedin: "https://www.linkedin.com/in/irfan-ali-8b868723b/",
    leetcode: "https://leetcode.com/irfanali777/",
    website: "https://irfanali.club",
    resume:
      "https://github.com/Irfanali0660/new_portfolio/raw/main/Irfan_ali.pdf",
  };

  // Each intent: keywords to match + a reply (string or function).
  const INTENTS = [
    {
      id: "greeting",
      keywords: ["hi", "hello", "hey", "yo", "hii", "hellow", "greetings"],
      reply:
        "Hi there! 👋 I'm Irfan's AI assistant. Ask me about his skills, experience, projects, or how to get in touch.",
    },
    {
      id: "about",
      keywords: [
        "who are you", "who is irfan", "who is he", "about you", "about irfan",
        "about yourself", "yourself", "introduce", "introduction", "summary",
        "background", "what do you do", "what does irfan do", "what does he do",
      ],
      reply:
        "Irfan Ali is a Software Engineer with 3+ years of experience building web applications with Angular and Node.js. He currently works at Neutrinos as a Software Engineer (SDE 2), where he helped build an enterprise low-code/no-code platform from the ground up — including workflow automation, case management and a multi-tenant architecture.",
    },
    {
      id: "experience",
      keywords: [
        "experience", "work", "job", "career", "neutrinos", "company",
        "employer", "currently", "where do you work", "years",
      ],
      reply:
        "Irfan has 3+ years of experience:\n\n🏢 Neutrinos — Software Engineer (SDE 2), Nov 2023–Present\n• Helped build the Alpha low-code/no-code platform & Workflow Studio from the ground up with Angular 17 (standalone components, signals)\n• Built the multi-tenant architecture for enterprise apps\n• Built Config Ledger, a Git-like version control system for configuration\n• Built a reusable Lit component library (50+ components)\n• Optimized DB queries from ~2s to under 500ms\n\n💻 MEAN Stack Developer, 2022–Jan 2024\n• Full-stack apps with Angular, Node.js & MongoDB; e-commerce & forum platforms; JWT/OAuth auth; AWS + CI/CD deploys",
    },
    {
      id: "skills",
      keywords: [
        "skill", "skills", "tech", "technology", "technologies", "stack",
        "know", "expert", "good at", "languages", "tools", "framework",
      ],
      reply:
        "Irfan's tech stack:\n\n🎨 Frontend: Angular 16–22, TypeScript, RxJS, Signals, Lit, Web Components, PrimeNG, Angular CDK, Monaco Editor, Nx Monorepo, HTML/CSS/SCSS\n⚙️ Backend: NestJS, Node.js, Express, REST APIs, Knex, JWT, OAuth/OIDC, Testcontainers\n🗄️ Database: PostgreSQL, MongoDB, MySQL, Redis, Meilisearch\n☁️ DevOps: Docker, Kubernetes, Helm, AWS, CI/CD, Git, RabbitMQ, OpenTelemetry, SigNoz, Jest, Webpack\n🧠 Concepts: SDK Development, Microservices, Event-Driven & Multi-tenant Architecture, BPMN/Workflow Engines, System Design\n🗣️ Languages: English, Malayalam, Tamil",
    },
    {
      id: "frontend",
      keywords: ["angular", "frontend", "front-end", "ui", "rxjs", "signals", "typescript", "scss", "lit", "web components", "primeng", "monaco", "nx", "cdk"],
      reply:
        "On the frontend Irfan specializes in Angular (versions 16–22) with TypeScript, RxJS and Signals, plus HTML, CSS and SCSS. At Neutrinos he builds features with Angular 17 standalone components and a 50+ component reusable Lit library.",
    },
    {
      id: "backend",
      keywords: ["backend", "back-end", "node", "nestjs", "express", "api", "server", "jwt", "oauth", "oidc", "knex", "testcontainers"],
      reply:
        "On the backend Irfan works with NestJS, Node.js and Express, building REST APIs secured with JWT and OAuth. He's also built Config Ledger — a Git-like version control system for configuration.",
    },
    {
      id: "database",
      keywords: ["database", "db", "sql", "postgres", "postgresql", "mongo", "mongodb", "mysql", "data", "redis", "meilisearch", "cache"],
      reply:
        "Irfan works with PostgreSQL, MongoDB and MySQL. He once optimized key database queries from about 2 seconds down to under 500ms.",
    },
    {
      id: "devops",
      keywords: ["devops", "docker", "kubernetes", "k8s", "aws", "ci/cd", "cicd", "deploy", "rabbitmq", "cloud", "opentelemetry", "telemetry", "observability", "signoz", "jest", "testing", "webpack", "helm"],
      reply:
        "For DevOps Irfan uses Docker, Kubernetes and AWS, with CI/CD pipelines, Git for version control and RabbitMQ for async messaging.",
    },
    {
      id: "projects",
      keywords: [
        "project", "projects", "built", "made", "portfolio", "work samples",
        "alpha", "config ledger", "workflow", "case management", "lit",
        "component library", "plugin", "renderer",
      ],
      reply:
        "Irfan's key work at Neutrinos:\n\n🚀 Alpha Platform — a low-code/no-code platform built on a renderer + plugin architecture, with a drag-and-drop Workflow Studio, multi-tenant tenancy and case management (Angular 17, NestJS)\n📒 Config Ledger — a Git-like version control plugin for configuration (branches, commits, merges)\n🗂️ Case Management — case-tracking module with inbox, filtering & assignment\n🧩 Lit Component Library — 50+ reusable Web Components powering the platform UI\n\nPersonal projects: DevDom (forum), Timex (e-commerce), ShortGen (URL/QR generator), Netflix clone & more. Scroll to the Projects section to explore them!",
    },
    {
      id: "education",
      keywords: ["education", "study", "studied", "college", "degree", "diploma", "school", "polytechnic", "cgpa", "qualification"],
      reply:
        "🎓 Diploma in Computer Engineering — Madin Polytechnic, Malappuram (2016–2022), CGPA 8.65\n🏫 Higher Secondary — GVHSS Kondotty (2017–2019)\n\nCoursework: Data Structures, Docker, Kubernetes, Microservices Architecture, System Design Basics.",
    },
    {
      id: "contact",
      keywords: ["contact", "reach", "email", "phone", "call", "number", "linkedin", "github", "connect", "message", "get in touch"],
      reply: () =>
        `You can reach Irfan here:\n\n📧 <a href="mailto:${PROFILE.email}">${PROFILE.email}</a>\n📞 <a href="tel:${PROFILE.phone.replace(/\s+/g, "")}">${PROFILE.phone}</a>\n💼 <a href="${PROFILE.linkedin}" target="_blank" rel="noopener">LinkedIn</a>\n💻 <a href="${PROFILE.github}" target="_blank" rel="noopener">GitHub</a>\n🌐 <a href="${PROFILE.website}" target="_blank" rel="noopener">irfanali.club</a>\n\nOr use the contact form at the bottom of this page!`,
    },
    {
      id: "hire",
      keywords: ["hire", "available", "freelance", "opportunity", "job offer", "recruit", "open to", "looking for"],
      reply:
        "Yes! Irfan is open to interesting opportunities and freelancing. The best way to start a conversation is by email (irfu3844@gmail.com) or the contact form below. 🙌",
    },
    {
      id: "resume",
      keywords: ["resume", "cv", "download", "pdf"],
      reply: () =>
        `You can download Irfan's resume here: <a href="${PROFILE.resume}" target="_blank" rel="noopener">📄 Download Resume (PDF)</a>`,
    },
    {
      id: "location",
      keywords: ["location", "where", "live", "based", "place", "city", "country", "kerala", "india"],
      reply: () => `Irfan is based in ${PROFILE.location}. 📍`,
    },
    {
      id: "thanks",
      keywords: ["thanks", "thank you", "thx", "appreciate", "great", "awesome", "cool", "nice"],
      reply: "You're welcome! 😊 Anything else you'd like to know about Irfan?",
    },
  ];

  const FALLBACK =
    "I'm not sure about that one 🤔 — but I can tell you about Irfan's <b>skills</b>, <b>experience</b>, <b>projects</b>, <b>education</b>, or how to <b>contact</b> him. Try one of the suggestions below!";

  const QUICK_QUESTIONS = [
    "What does Irfan do?",
    "What are his skills?",
    "Show his experience",
    "His top projects",
    "How to contact him?",
  ];

  /* ---------- 2. Matching logic ---------- */
  // Whole-word / phrase matching (with word boundaries) so short keywords
  // like "hi", "yo", "ui" don't falsely match inside words such as
  // "this", "your", "build" — and phrases like "about you" don't match
  // "about your projects".
  function escapeRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function keywordHits(text, kw) {
    return new RegExp("\\b" + escapeRe(kw) + "\\b", "i").test(text);
  }

  function generateReply(rawText) {
    const text = rawText.toLowerCase().trim();
    let best = null;
    let bestScore = 0;

    for (const intent of INTENTS) {
      let score = 0;
      for (const kw of intent.keywords) {
        if (keywordHits(text, kw)) {
          // multi-word phrases are more specific, so weight them higher.
          score += kw.indexOf(" ") >= 0 ? 3 : 1;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        best = intent;
      }
    }

    if (best && bestScore > 0) {
      return typeof best.reply === "function" ? best.reply() : best.reply;
    }
    return FALLBACK;
  }

  /* ---------- 3. Styles ---------- */
  const css = `
  #ai-fab{position:fixed;right:24px;bottom:24px;z-index:9998;width:60px;height:60px;border-radius:50%;
    border:none;cursor:pointer;background:linear-gradient(135deg,#F5A623,#ffca5f);color:#fff;
    box-shadow:0 8px 24px rgba(245, 166, 35,.45);display:flex;align-items:center;justify-content:center;
    transition:transform .25s ease,box-shadow .25s ease;font-size:26px;}
  #ai-fab:hover{transform:scale(1.08);box-shadow:0 10px 30px rgba(245, 166, 35,.6);}
  #ai-fab .ai-fab-badge{position:absolute;top:-4px;right:-4px;background:#222831;color:#fff;font-size:9px;
    font-weight:700;padding:3px 6px;border-radius:10px;letter-spacing:.5px;font-family:Poppins,sans-serif;}
  #ai-panel{position:fixed;right:24px;bottom:96px;z-index:9999;width:370px;max-width:calc(100vw - 32px);
    height:520px;max-height:calc(100vh - 130px);background:#fff;border-radius:16px;overflow:hidden;
    display:flex;flex-direction:column;box-shadow:0 18px 50px rgba(0,0,0,.28);font-family:Poppins,sans-serif;
    opacity:0;transform:translateY(20px) scale(.96);pointer-events:none;transition:opacity .25s ease,transform .25s ease;}
  #ai-panel.open{opacity:1;transform:translateY(0) scale(1);pointer-events:auto;}
  .ai-header{background:linear-gradient(135deg,#222831,#393e46);color:#fff;padding:16px 18px;display:flex;
    align-items:center;gap:12px;}
  .ai-header .ai-avatar{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#F5A623,#ffca5f);
    display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px;flex:0 0 auto;}
  .ai-header h4{margin:0;font-size:15px;font-weight:600;color:#fff;}
  .ai-header p{margin:0;font-size:11px;opacity:.7;display:flex;align-items:center;gap:5px;}
  .ai-header p .dot{width:7px;height:7px;border-radius:50%;background:#2ecc71;display:inline-block;}
  .ai-header .ai-close{margin-left:auto;background:none;border:none;color:#fff;font-size:22px;cursor:pointer;
    opacity:.7;line-height:1;}
  .ai-header .ai-close:hover{opacity:1;}
  .ai-body{flex:1;overflow-y:auto;padding:16px;background:#f4f5f7;display:flex;flex-direction:column;gap:10px;}
  .ai-msg{max-width:85%;padding:10px 13px;border-radius:14px;font-size:13px;line-height:1.5;white-space:pre-wrap;
    word-wrap:break-word;animation:aiFade .3s ease;}
  .ai-msg a{color:#F5A623;font-weight:600;}
  .ai-msg.bot{background:#fff;color:#2d2d2d;align-self:flex-start;border-bottom-left-radius:4px;
    box-shadow:0 2px 6px rgba(0,0,0,.06);}
  .ai-msg.user{background:linear-gradient(135deg,#F5A623,#ffca5f);color:#fff;align-self:flex-end;
    border-bottom-right-radius:4px;}
  @keyframes aiFade{from{opacity:0;transform:translateY(6px);}to{opacity:1;transform:translateY(0);}}
  .ai-typing{display:flex;gap:4px;align-self:flex-start;background:#fff;padding:12px 14px;border-radius:14px;
    border-bottom-left-radius:4px;box-shadow:0 2px 6px rgba(0,0,0,.06);}
  .ai-typing span{width:7px;height:7px;border-radius:50%;background:#bbb;animation:aiBounce 1.2s infinite;}
  .ai-typing span:nth-child(2){animation-delay:.2s;}
  .ai-typing span:nth-child(3){animation-delay:.4s;}
  @keyframes aiBounce{0%,60%,100%{transform:translateY(0);opacity:.5;}30%{transform:translateY(-5px);opacity:1;}}
  .ai-quick{display:flex;flex-wrap:wrap;gap:7px;padding:10px 12px 0;background:#f4f5f7;}
  .ai-quick button{background:#fff;border:1px solid #e2e2e2;color:#F5A623;font-size:11.5px;padding:6px 11px;
    border-radius:16px;cursor:pointer;font-family:Poppins,sans-serif;transition:all .2s ease;}
  .ai-quick button:hover{background:#F5A623;color:#fff;border-color:#F5A623;}
  .ai-input{display:flex;padding:12px;background:#fff;border-top:1px solid #eee;gap:8px;}
  .ai-input input{flex:1;border:1px solid #e2e2e2;border-radius:22px;padding:10px 15px;font-size:13px;outline:none;
    font-family:Poppins,sans-serif;}
  .ai-input input:focus{border-color:#F5A623;}
  .ai-input button{background:linear-gradient(135deg,#F5A623,#ffca5f);border:none;color:#fff;width:40px;height:40px;
    border-radius:50%;cursor:pointer;font-size:16px;flex:0 0 auto;transition:transform .2s ease;}
  .ai-input button:hover{transform:scale(1.1);}
  `;

  /* ---------- 4. Build DOM ---------- */
  function init() {
    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    const fab = document.createElement("button");
    fab.id = "ai-fab";
    fab.setAttribute("aria-label", "Open AI assistant");
    fab.innerHTML = '<span>🤖</span>';

    const panel = document.createElement("div");
    panel.id = "ai-panel";
    panel.innerHTML = `
      <div class="ai-header">
        <div class="ai-avatar">IA</div>
        <div>
          <h4>Ask Irfan AI</h4>
          <p><span class="dot"></span> Online · usually instant</p>
        </div>
        <button class="ai-close" aria-label="Close">&times;</button>
      </div>
      <div class="ai-body" id="ai-body"></div>
      <div class="ai-quick" id="ai-quick"></div>
      <form class="ai-input" id="ai-form">
        <input type="text" id="ai-text" placeholder="Ask me about Irfan..." autocomplete="off" />
        <button type="submit" aria-label="Send">➤</button>
      </form>`;

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    const body = panel.querySelector("#ai-body");
    const quick = panel.querySelector("#ai-quick");
    const form = panel.querySelector("#ai-form");
    const input = panel.querySelector("#ai-text");
    let greeted = false;

    function scrollDown() {
      body.scrollTop = body.scrollHeight;
    }

    function addMessage(html, who) {
      const div = document.createElement("div");
      div.className = "ai-msg " + who;
      div.innerHTML = html;
      body.appendChild(div);
      scrollDown();
    }

    function showTyping() {
      const t = document.createElement("div");
      t.className = "ai-typing";
      t.id = "ai-typing";
      t.innerHTML = "<span></span><span></span><span></span>";
      body.appendChild(t);
      scrollDown();
    }
    function hideTyping() {
      const t = body.querySelector("#ai-typing");
      if (t) t.remove();
    }

    function botRespond(text) {
      showTyping();
      const reply = generateReply(text);
      setTimeout(function () {
        hideTyping();
        addMessage(reply, "bot");
      }, 500 + Math.min(reply.length * 6, 700));
    }

    function handleUser(text) {
      const clean = text.trim();
      if (!clean) return;
      addMessage(escapeHtml(clean), "user");
      botRespond(clean);
    }

    function escapeHtml(s) {
      return s.replace(/[&<>"]/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
      });
    }

    // Quick-question chips
    QUICK_QUESTIONS.forEach(function (q) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = q;
      b.addEventListener("click", function () {
        handleUser(q);
      });
      quick.appendChild(b);
    });

    function openPanel() {
      panel.classList.add("open");
      if (!greeted) {
        greeted = true;
        setTimeout(function () {
          addMessage(
            "Hi! 👋 I'm <b>Irfan's AI assistant</b>. Ask me anything about his skills, experience or projects — or tap a suggestion below.",
            "bot"
          );
        }, 250);
      }
      setTimeout(function () {
        input.focus();
      }, 300);
    }
    function closePanel() {
      panel.classList.remove("open");
    }

    fab.addEventListener("click", function () {
      panel.classList.contains("open") ? closePanel() : openPanel();
    });
    panel.querySelector(".ai-close").addEventListener("click", closePanel);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      handleUser(input.value);
      input.value = "";
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
