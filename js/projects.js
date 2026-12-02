const projects = [
  {
    terminalCmd: "ls projetos/lupa_forense/",
    terminalOut: "Lupa Forense — Vitrine pública | Impacto: 1.638 linhas, 38 testes, 100% offline",
    imgBg: "linear-gradient(135deg,rgba(6,182,212,0.22),rgba(139,92,246,0.18))",
    statusStyle: "background:rgba(6,182,212,0.18);color:var(--cyan);border-color:rgba(6,182,212,0.35);",
    statusIcon: "eye",
    statusIconColor: "var(--cyan)",
    statusLabel: "Vitrine pública",
    icon: "scan-eye",
    iconColor: "var(--cyan)",
    impactIcon: "shield-check",
    impact: "1.638 linhas · 38 testes · 100% offline",
    title: "Lupa Forense *",
    desc: "Triagem local de PDF e DOCX: texto invisível, cor branca, instruções escondidas em metadados e integridade do arquivo. Relatório com página, coordenadas e SHA-256. Prévia marca cada região na página. O documento não sai da máquina.",
    tech: ["Python", "PyMuPDF", "Tkinter", "SQLite", "PyInstaller"],
    linkType: "github",
    linkHref: "https://github.com/igortude/lupa-forense-showcase",
    linkLabel: "Ver a vitrine"
  },
  {
    terminalCmd: "ls projetos/audire/",
    terminalOut: "AUDIRE — Registro INPI BR 51 2026 010666-4 | Impacto: plataforma multi-tenant em produção",
    imgBg: "linear-gradient(135deg,rgba(139,92,246,0.25),rgba(245,158,11,0.12))",
    statusStyle: "background:rgba(245,158,11,0.18);color:#fbbf24;border-color:rgba(245,158,11,0.35);",
    statusIcon: "award",
    statusIconColor: "#fbbf24",
    statusLabel: "Registro INPI",
    icon: "radio",
    iconColor: "#a78bfa",
    impactIcon: "award",
    impact: "Programa registrado no INPI",
    title: "AUDIRE",
    desc: "Plataforma de gestão para radiodifusão: painel master e painéis por emissora, controle de acesso por perfil e 10 módulos de integração. IA aplicada com transcrição via Whisper, RAG sobre a base e briefings executivos por voz.",
    tech: ["React 19", "TypeScript", "Node.js", "MariaDB", "Docker"],
    linkType: "disabled",
    linkLabel: "Código privado"
  },
  {
    terminalCmd: "ls projetos/minha_viagem_ideal/",
    terminalOut: "minha-viagem-ideal — Público | Impacto: compara custo total da família, não só a passagem",
    imgBg: "linear-gradient(135deg,rgba(16,185,129,0.2),rgba(6,182,212,0.15))",
    statusStyle: "background:rgba(16,185,129,0.2);color:#34d399;border-color:rgba(16,185,129,0.3);",
    statusIcon: "check-circle-2",
    statusIconColor: "#34d399",
    statusLabel: "Público",
    icon: "plane",
    iconColor: "#34d399",
    impactIcon: "wallet",
    impact: "Custo total da família",
    title: "minha-viagem-ideal",
    desc: "Compara voos e ônibus pelo custo total da família — bagagem, deslocamento e hospedagem — em vez de só o preço da passagem. Monta o roteiro dia a dia e aceita comandos por voz. Roda 100% local.",
    tech: ["Python", "APIs REST", "SQLite", "Whisper"],
    linkType: "github",
    linkHref: "https://github.com/igortude/minha-viagem-ideal",
    linkLabel: "Ver no GitHub"
  },
  {
    terminalCmd: "ls projetos/dashboard_bi_+_rag_—_ct_no_limits/",
    terminalOut: "Dashboard BI + RAG — Concluído | Impacto: IA local + dados reais de negócio",
    imgBg: "linear-gradient(135deg,rgba(6,182,212,0.2),rgba(139,92,246,0.2))",
    statusStyle: "background:rgba(16,185,129,0.2);color:#34d399;border-color:rgba(16,185,129,0.3);",
    statusIcon: "check-circle-2",
    statusIconColor: "#34d399",
    statusLabel: "Concluído",
    icon: "brain",
    iconColor: "var(--cyan)",
    impactIcon: "brain",
    impact: "IA local + dados reais de negócio",
    title: "Dashboard BI + RAG — CT No Limits",
    desc: "Dashboard analítico com dados reais: churn, KPIs e visualizações interativas. O agente responde perguntas em linguagem natural e traduz a pergunta em SQL, com Llama rodando local — sem custo de API e sem dado saindo da empresa.",
    tech: ["Streamlit", "Plotly", "LangChain", "Llama", "SQLite"],
    linkType: "github",
    linkHref: "https://github.com/igortude/nolimits_bi",
    linkLabel: "Ver no GitHub"
  },
  {
    terminalCmd: "ls projetos/itudeagent/",
    terminalOut: "itudeAgent — Em desenvolvimento | Impacto: comandos locais antes do LLM",
    imgBg: "linear-gradient(135deg,rgba(139,92,246,0.25),rgba(6,182,212,0.18))",
    statusStyle: "background:rgba(139,92,246,0.2);color:#a78bfa;border-color:rgba(139,92,246,0.35);",
    statusIcon: "hammer",
    statusIconColor: "#a78bfa",
    statusLabel: "Em desenvolvimento",
    icon: "mic",
    iconColor: "#a78bfa",
    impactIcon: "zap",
    impact: "Comandos locais antes do LLM",
    title: "itudeAgent",
    desc: "Agente pessoal por voz, em desenvolvimento. Reconhece comandos e executa ações locais antes de acionar o LLM — menos latência e menos custo — e responde com TTS offline.",
    tech: ["Node.js", "Express", "Ollama", "TTS"],
    linkType: "github",
    linkHref: "https://github.com/igortude/itudeAgent",
    linkLabel: "Ver no GitHub"
  },
  {
    terminalCmd: "ls projetos/astrostudy/",
    terminalOut: "AstroStudy — Concluído | Impacto: Análise de asteroides com dados reais da NASA",
    imgBg: "linear-gradient(135deg,rgba(6,182,212,0.2),rgba(139,92,246,0.2))",
    statusStyle: "background:rgba(16,185,129,0.2);color:#34d399;border-color:rgba(16,185,129,0.3);",
    statusIcon: "check-circle-2",
    statusIconColor: "#34d399",
    statusLabel: "Concluído",
    icon: "telescope",
    iconColor: "var(--cyan)",
    impactIcon: "star",
    impact: "Dados reais da NASA",
    title: "AstroStudy",
    desc: "Classificação de risco de asteroides próximos da Terra com dados da API NeoWs, da NASA. Modelos de ML, validação e visualização.",
    tech: ["Python", "ML", "NASA API", "Pandas"],
    linkType: "github",
    linkHref: "https://github.com/igortude/astrostudy",
    linkLabel: "Ver no GitHub"
  },
  {
    terminalCmd: "ls projetos/architectai/",
    terminalOut: "ArchitectAI — Concluído | Impacto: reduz custo de tokens por projeto",
    imgBg: "linear-gradient(135deg,rgba(245,158,11,0.18),rgba(139,92,246,0.2))",
    statusStyle: "background:rgba(16,185,129,0.2);color:#34d399;border-color:rgba(16,185,129,0.3);",
    statusIcon: "check-circle-2",
    statusIconColor: "#34d399",
    statusLabel: "Concluído",
    icon: "cpu",
    iconColor: "#fbbf24",
    impactIcon: "trending-down",
    impact: "Reduz custo de tokens",
    title: "ArchitectAI",
    desc: "Analisa um repositório, identifica o tipo de tarefa e recomenda o modelo e a estratégia de prompt com melhor relação custo-resultado para aquela base de código.",
    tech: ["TypeScript", "Node.js", "LLM", "CLI"],
    linkType: "github",
    linkHref: "https://github.com/igortude/ArchitectAI",
    linkLabel: "Ver no GitHub"
  }
];

function renderProjects() {
  const container = document.getElementById("projects-container");
  if (!container) return;

  function renderLink(p) {
    if (p.linkType === "github") {
      return `<a href="${p.linkHref}" target="_blank" rel="noopener noreferrer" class="project-link" style="color:var(--cyan);"><i data-lucide="github" style="stroke:var(--cyan)"></i>${p.linkLabel}</a>`;
    }
    if (p.linkType === "external") {
      return `<a href="${p.linkHref}" target="_blank" rel="noopener noreferrer" class="project-link" style="color:var(--cyan);"><i data-lucide="external-link" style="stroke:var(--cyan)"></i>${p.linkLabel}</a>`;
    }
    return `<span class="project-link disabled"><i data-lucide="lock" style="width:16px;height:16px;stroke:currentColor"></i>${p.linkLabel}</span>`;
  }

  container.innerHTML = projects.map(p => `
    <div class="project-card" data-terminal-cmd="${p.terminalCmd}" data-terminal-out="${p.terminalOut}">
      <div class="project-img" style="background:${p.imgBg};">
        <span class="project-status-badge" style="${p.statusStyle}">
          <i data-lucide="${p.statusIcon}" style="width:12px;height:12px;stroke:${p.statusIconColor}"></i>${p.statusLabel}
        </span>
        <i data-lucide="${p.icon}" style="stroke:${p.iconColor};width:48px;height:48px;"></i>
      </div>
      <div class="project-body">
        <span class="impact-badge"><i data-lucide="${p.impactIcon}" style="stroke:#10b981"></i>${p.impact}</span>
        <div class="project-title">${p.title}</div>
        <p class="project-desc">${p.desc}</p>
        <div class="tech-tags">${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join("")}</div>
        ${renderLink(p)}
      </div>
    </div>
  `).join("");

  // Reinicializa os ícones Lucide nos cards recém-injetados
  if (typeof lucide !== "undefined") lucide.createIcons();
}

document.addEventListener("DOMContentLoaded", renderProjects);
