const Playground = [
  {
    tag: "Web",
    title: "IoT Dashboard",
    comp: "Orion - LCI",
    date: "2026",
    desc: "Continued and maintained a real-time IoT monitoring dashboard as the frontend developer in a two-person intern team. Integrated the dashboard with the backend REST API and walked the business team through features and data flow for their proposal.",
    liveUrl: "",
    sourceUrl: "",
    tech: ["React.js", "Chakra UI", "React Query", "Zustand", "Axios", "REST API"],
    key: ["REST API integration", "Auto-polling data", "Dashboard UI", "Business walkthrough"],
    img: "assets/img/logo-orion.png"
  },
  {
    tag: "Web",
    title: "Trip AI",
    comp: "LCI",
    date: "",
    desc: "AI-powered travel application. Set up the project's folder structure, chose libraries together with the mentor, and collaborated with the UI/UX team to turn designs into interfaces, including an interactive map view.",
    liveUrl: "",
    sourceUrl: "",
    tech: ["Next.js", "React 19", "TanStack Query", "Radix UI", "MapLibre GL"],
    key: ["Interactive map", "Project architecture", "Library selection", "Design-to-code"],
    img: "assets/img/logo-tripisia2.png"
  },
  {
    tag: "Web",
    title: "digitalpass.id",
    comp: "PT Telkom Indonesia",
    date: "Apr 2024 - Sep 2024",
    desc: "Front-end intern on a digital product quality assurance platform, working in a full scrum team across 10 sprints. Built new features, fixed bugs, optimized existing ones, and unified inconsistent confirmation popups into one standardized component.",
    liveUrl: "https://digitalpass.id/",
    sourceUrl: "",
    tech: ["JavaScript", "Vue.js", "Nuxt.js", "Figma", "Jira", "Git"],
    key: ["Reusable popup component", "Product status list", "Heuristic evaluation fixes", "10 scrum sprints"],
    img: "assets/img/dtp-logo-red.png"
  },
  {
    tag: "Web",
    title: "Internal IRS",
    comp: "Infrastructure Request System - PT TMA",
    date: "2023",
    desc: "Fullstack internal web feature for submitting office infrastructure requests (e.g. laptops). Includes a request form, a linear admin-to-director approval flow with real-time status updates, and role-based access managed through the database.",
    liveUrl: "",
    sourceUrl: "",
    tech: ["Vue.js", "Nuxt.js", "Tailwind CSS", "Django", "PostgreSQL"],
    key: ["Request form", "Approval workflow", "Real-time status", "Role-based access"],
    img: ""
  },
  {
    tag: "Mobile",
    title: "WellnessPlate",
    comp: "Bangkit Academy",
    date: "2023",
    desc: "Capstone project: a nutrition recommendation app with image recognition. Served as mobile developer and UI/UX designer, defined the app flow (e.g. login) for the backend and ML teams, and built the health article feed.",
    liveUrl: "",
    sourceUrl: "https://github.com/mdzuana/Nutrisiapp",
    tech: ["Kotlin", "MVVM", "Hilt", "Retrofit", "Glide", "DataStore", "Navigation Component", "Coroutines"],
    key: ["Image recognition", "Health article feed", "Login flow", "MVVM + Hilt"],
    img: "assets\\img\\logoWP.png"
  },
  {
    tag: "Mobile",
    title: "AiProtectTA",
    comp: "Thesis Project",
    date: "2025",
    desc: "Android image classifier that protects its on-device AI model from reverse engineering using AES encryption and R8 obfuscation. Decrypted model data stays only in RAM, with a classification history screen and charts.",
    liveUrl: "https://ejournal.jak-stik.ac.id/index.php/komputasi/article/view/3781",
    sourceUrl: "https://github.com/mdzuana/aiProtectTA/",
    tech: ["Kotlin", "Jetpack Compose", "CameraX", "TensorFlow Lite", "Room", "Vico"],
    key: ["Encrypted AI model", "AES + R8 obfuscation", "RAM-only decryption", "Camera detection", "History & charts"],
    img: ""
  },
  {
  tag: "AI",
  title: "Radical Content Classification",
  comp: "Final Project · Pembelajaran mesin",
  date: "",
  desc: "Deep learning text classifier that detects radical, religion-based hate speech in Indonesian tweets. Merged three datasets, cleaned and balanced the data, then fine-tuned IndoBERT for 5 epochs on a Tesla T4 GPU, reaching about 94% accuracy, precision, and F1-score.",
  liveUrl: "",
  sourceUrl: "https://colab.research.google.com/drive/1a8o3mJFJRH0yqNqKg2d9FluuMXk3Fa5a?usp=sharing",
  tech: ["Python", "IndoBERT", "Hugging Face Transformers", "NLTK"],
  key: ["IndoBERT fine-tuning", "~94% accuracy", "Data balancing", "Text preprocessing"],
  img: ""
},
 
]

const galaxyThemes = [
  'rgba(124, 58, 237, 0.42)',  // cosmic violet
  'rgba(236, 72, 153, 0.42)',  // nebula pink
  // 'rgba(6, 182, 212, 0.38)',   // ion cyan
  // 'rgba(59, 130, 246, 0.4)',   // orbital blue
  'rgba(16, 185, 129, 0.36)',  // aurora emerald
  // 'rgba(249, 115, 22, 0.38)',  // solar amber
  'rgba(217, 70, 239, 0.38)',  // pulsar magenta
  // 'rgba(234, 179, 8, 0.34)',   // nova gold
];

const borderColors = [
  '263, 85%, 60%', // cosmic violet
  '330, 80%, 58%', // nebula pink
  // '187, 85%, 48%', // ion cyan
  // '217, 85%, 60%', // orbital blue
  '158, 70%, 48%', // aurora emerald
  // '25, 90%, 58%',  // solar amber
  '295, 80%, 60%', // pulsar magenta
  // '48, 90%, 52%',  // nova gold
];

const contentPlay = document.getElementById('play-content');

const tagIcons = {
  Web: '<svg class="proj-thumb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
  Mobile: '<svg class="proj-thumb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>',
  AI: '<svg class="proj-thumb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m12 3 1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M7 5H3"/><path d="M19 17v4"/><path d="M21 19h-4"/></svg>',
  Tools: '<svg class="proj-thumb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.22a6 6 0 0 1-7.521 7.521.978.978 0 0 0-.988.244L6.5 21.5a2.121 2.121 0 0 1-3-3l7.35-7.35a.978.978 0 0 0 .244-.988 6 6 0 0 1 7.521-7.521c.44.12.542.662.22.983z"/></svg>',
  default: '<svg class="proj-thumb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m12 2 8 4-8 4-8-4 8-4Z"/><path d="m4 12 8 4 8-4"/><path d="m4 16 8 4 8-4"/></svg>'
};

Playground.forEach((item, index) => {
  const borderCors = borderColors[index % borderColors.length];
  const color = galaxyThemes[index % galaxyThemes.length];
  const color2 = galaxyThemes[(index + 1) % galaxyThemes.length];
  const category = item.tag.toLowerCase();
  const company = typeof item.comp === 'string' ? item.comp.trim() : '';
  const projectDate = typeof item.date === 'string' ? item.date.trim() : '';

  const thumbIcon = tagIcons[item.tag] || tagIcons.default;
  const projectImage = item.img
    ? `<img src="${item.img}" alt="Gambar ${item.title}" loading="lazy">`
    : `<svg class="exp-media-placeholder" viewBox="0 0 160 120" role="img" aria-label="Ilustrasi proyek sementara" xmlns="http://www.w3.org/2000/svg">
        <circle cx="80" cy="60" r="27" fill=" ${color}"/>
        <ellipse cx="80" cy="60" rx="48" ry="15" fill="none" stroke="rgba(235, 220, 255, 0.8)" stroke-width="3" transform="rotate(-18 80 60)"/>
        <circle cx="71" cy="57" r="2.5" fill="#fff"/>
        <circle cx="89" cy="57" r="2.5" fill="#fff"/>
        <path d="M74 68q6 6 12 0" fill="none" stroke="#fff" stroke-linecap="round" stroke-width="2"/>
        <path d="m35 33 2 5 5 2-5 2-2 5-2-5-5-2 5-2zM124 83l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill="rgba(255,255,255,0.8)"/>
      </svg>`;
  const projectLinks = [
    { url: item.liveUrl, label: '↗ Live', primary: true },
    { url: item.sourceUrl, label: '⌥ Source code', primary: false }
  ]
    .filter(link => typeof link.url === 'string' && link.url.trim())
    .map(link => `<a class="exp-link${link.primary ? ' primary' : ''}" href="${link.url.trim()}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">${link.label}</a>`)
    .join('');

  const itemContent = `
  <div class="proj-card frosted-glass" data-cat="${category}" style="
      --glow: ${borderCors};
      border-color: hsla(var(--glow), 0.3);
      background-color: hsla(var(--glow), 0);
    " onclick="toggleCard(this)">
    <div class="proj-thumb thumb-${category}" style="background:  ${color};">
      <div class="proj-thumb-category">${item.tag}</div>
      <div class="proj-thumb-visual">
        <div class="proj-thumb-badge">${thumbIcon}</div>
        <div class="proj-thumb-copy">
          <div class="proj-thumb-initials">${item.title}</div>
          ${company ? `<div class="proj-thumb-meta">${company}</div>` : ''}
          ${projectDate ? `<div class="proj-thumb-meta">${projectDate}</div>` : ''}
        </div>
      </div>
    </div>
    
    <div class="expanded-inner">
      <div class="exp-content-wrapper">
        <div class="proj-stack" id="detail-stack-${index}">
          <div class="tech-badges">${item.tech.map(t => `<span class="tech-badge">${t}</span>`).join('')}</div>
        </div>
        <div class="exp-divider"></div>

        <div class="exp-row">
          <div class="exp-copy">
            <div class="exp-desc">${item.desc || ''}</div>
            <ul class="highlights">
              ${(item.key || []).map(feature => `<li>${feature}</li>`).join('')}
            </ul>
          </div>
          <div class="exp-media" style=" background: radial-gradient(circle at 50% 45%,  ${color} , rgba(8, 8, 20, 0.7));"> ${projectImage}</div>
        </div>
        ${projectLinks ? `<div class="exp-links">${projectLinks}</div>` : ''}
        <div class="close-hint">klik untuk tutup</div>
      </div>
    </div>
  </div>
`;
  // Menggunakan insertAdjacentHTML agar tidak me-render ulang seluruh elemen setiap loop
  contentPlay.insertAdjacentHTML('beforeend', itemContent);
});
