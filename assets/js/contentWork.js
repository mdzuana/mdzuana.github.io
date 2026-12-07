const experience = [
  {
    title: "Front-End Engineer",
    comp: "PT. Layanan Cerdas Indonesia",
    date: "Oct 2025 - Apr 2026",
    desc: [
      "Developed responsive real-time dashboards for an IoT platform to monitor and manage devices and sensor data, while supporting a scalable big data architecture.",
      "Designed and developed end-to-end frontend interfaces for Trip AI, an AI-powered travel application, covering both user-facing features and a comprehensive admin dashboard while integrating core AI functionalities.",
      "Integrated RESTful and MQTT connections to bridge backend AI and IoT systems with the UI.",
      "Collaborated with backend teams to design a scalable system architecture for a Big Data IoT platform."
    ],
    tech: ["Javascript", "Typescript", "React.js", "Next", "WebSocket", "Mqtt", "Kafka"]
  },
  {
    title: "Developer Intern",
    comp: "PT Telkom Indonesia",
    date: "Apr 2024 - Sep 2024",
    desc: [
      "Developed new features, fixed bugs, and optimized existing features for digitalpass.id, a digital product quality assurance platform.",
      "Worked in a full agile team (PM, scrum master, UI/UX) across 10 sprints, participating in sprint planning, reviews, and retrospectives.",
      "Resolved findings from team evaluations, including critical vulnerabilities, and contributed to a Heuristic Evaluation of the UI/UX.",
      "Built the all-products status list on top of a heavy, non-paginated API by proposing a per-item API request approach, aligned with the FE mentor and UI/UX.",
      "Identified inconsistent confirmation popups and consolidated them into one reusable component with standardized confirmation texts."
    ],
    tech: ["Javascript", "Vue.js", "Nuxt.js", "Figma", "Jira", "Git"]
  },
  {
    title: "Fullstack Developer Intern",
    comp: "PT TMA",
    date: "2023",
    desc: [
      "Built the Infrastructure Request System, an internal feature for submitting office equipment requests (e.g. laptops).",
      "Implemented a linear approval workflow (submit, admin, director, revise/reject) with approval pages whose updates reflect in real time on the employee's request page.",
      "Designed the database tables for infrastructure data and adjusted access roles without affecting existing ones.",
      "Managed page access through the database using PostgreSQL and DBeaver."
    ],
    tech: ["Vue.js", "Nuxt.js", "Tailwind CSS", "Django", "PostgreSQL", "DBeaver"]
  }
];

const content = document.getElementById('exp-content');

experience.forEach((item, index) => {
  // Membuat elemen baru dengan isi yang berbeda
  const itemContent = `
    <div class="card-item">
      <div class="circle"></div>
      <div class="card-exp frosted-glass">

        <button type="button" class="nav-arrow prev-arrow glow-effect" aria-label="Previous work experience">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 18L9 12L15 6" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>

        <div class="card-content">
          <div class="card-header">        
            <div class="date muted-text">
              ${item.date}
            </div>
            <div class="header-top">
              
              <div class="job"> ${item.title}</div>
              
            </div>
            <div class="comp"> 
              ${item.comp}
            </div>
            <div class="tech-stack" id="detail-stack-${index}">
              <span class="tech-text">${item.tech.join(', ')}</span>
              <span class="tech-badges"> ${item.tech.map(t => `<span class="tech-badge">${t}</span>`).join('')}</span>
            </div>
          </div>
          <div class="card-body">
            <div class="desc-perusahaan">
              <ul>
                ${item.desc.map(point => `<li>${point}</li>`).join('')}
              </ul>
            </div>
          </div>
          <div class="card-footer">
            <button class="glow-effect"> Tampilkan Semua </button>
          </div>
        </div>

        <button type="button" class="nav-arrow next-arrow glow-effect" aria-label="Next work experience">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18L15 12L9 6" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>

      </div>
    </div>
    `;
  // Memasukkan ke dalam HTML
  content.innerHTML += itemContent;
});
