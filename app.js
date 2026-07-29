// SNG AI Academy - Fortune 100 Executive Marketing Application Controller

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavbar();
  initTrackTabs();
  initRoiCalculator();
  initFaqAccordion();
  initModal();
  initMockupSidebar();
});

// Light/Dark Mode Theme Switcher Controller
function initThemeToggle() {
  const themeBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-toggle-icon');
  const htmlEl = document.documentElement;

  const savedTheme = localStorage.getItem('sng_theme') || 'light';
  setTheme(savedTheme);

  themeBtn.addEventListener('click', () => {
    const currentTheme = htmlEl.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });

  function setTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('sng_theme', theme);
    if (theme === 'dark') {
      themeIcon.textContent = '☀️';
      themeBtn.setAttribute('title', 'Switch to Soft Cream Light Mode');
    } else {
      themeIcon.textContent = '🌙';
      themeBtn.setAttribute('title', 'Switch to Deep Charcoal Dark Mode');
    }
  }
}

// Sticky Navbar Scroll Handler
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// Program Tracks Data & Tab Handler
const trackData = {
  exec: {
    badge: '4-Week Intensive • Executive Hybrid Masterclass',
    title: 'Executive Suite AI Vision & Governance Track',
    desc: 'Tailored specifically for CEOs, CTOs, CFOs, and VPs. Gain the strategic clarity to lead your enterprise AI mandate, allocate capital with precision, and enforce rigorous security standards.',
    modules: [
      { num: '01', title: 'Strategic AI Opportunity & Use-Case Mapping', time: 'Week 1' },
      { num: '02', title: 'Enterprise Security, Compliance & SOC2', time: 'Week 2' },
      { num: '03', title: 'Evaluating AI Vendors vs Building In-House', time: 'Week 3' },
      { num: '04', title: 'Executive AI Roadmap & Board Pitch', time: 'Week 4' }
    ]
  },
  eng: {
    badge: '8-Week Deep Dive • Engineering Architect Certification',
    title: 'Autonomous Agent & Multi-Agent Architecture Track',
    desc: 'For CTOs, Principal Engineers, and Tech Leads. Build production RAG pipelines, fine-tuned domain models, vector search, and autonomous multi-agent systems using LangChain and AutoGen.',
    modules: [
      { num: '01', title: 'Enterprise RAG & Hybrid Vector Search', time: 'Weeks 1-2' },
      { num: '02', title: 'Multi-Agent Systems & Tool Calling', time: 'Weeks 3-4' },
      { num: '03', title: 'Private Model Fine-Tuning & Quantization', time: 'Weeks 5-6' },
      { num: '04', title: 'VPC Deployment, Latency & Guardrails', time: 'Weeks 7-8' }
    ]
  },
  ops: {
    badge: '6-Week Program • Operations & Product Lead Certification',
    title: 'Enterprise AI Operations & Change Management Track',
    desc: 'For VP Ops, Product Managers, and Process Leads. Transform operational workflows, automate cross-departmental bottlenecks, and drive 95%+ employee adoption.',
    modules: [
      { num: '01', title: 'Process Automation & Workflow Audit', time: 'Weeks 1-2' },
      { num: '02', title: 'Building Custom Internal AI Assistants', time: 'Weeks 3-4' },
      { num: '03', title: 'Employee Upskilling & SOP Playbooks', time: 'Week 5' },
      { num: '04', title: 'Real-Time ROI & Performance Dashboards', time: 'Week 6' }
    ]
  }
};

function initTrackTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const badgeEl = document.getElementById('track-badge');
  const titleEl = document.getElementById('track-title');
  const descEl = document.getElementById('track-desc');
  const modulesContainer = document.getElementById('track-modules');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const trackKey = btn.getAttribute('data-track');
      const data = trackData[trackKey];

      if (data) {
        badgeEl.textContent = data.badge;
        titleEl.textContent = data.title;
        descEl.textContent = data.desc;

        modulesContainer.innerHTML = data.modules.map(mod => `
          <div class="module-item">
            <span><span class="module-num">${mod.num}</span> ${mod.title}</span>
            <span>${mod.time}</span>
          </div>
        `).join('');
      }
    });
  });
}

// Audited Executive ROI Calculator
function initRoiCalculator() {
  const teamSizeSlider = document.getElementById('slider-team-size');
  const costSlider = document.getElementById('slider-cost');
  const efficiencySlider = document.getElementById('slider-efficiency');

  const teamSizeVal = document.getElementById('team-size-val');
  const costVal = document.getElementById('cost-val');
  const efficiencyVal = document.getElementById('efficiency-val');

  const calcSavings = document.getElementById('calc-savings');
  const calcHours = document.getElementById('calc-hours');
  const calcPayback = document.getElementById('calc-payback');

  function calculateROI() {
    const teamSize = parseInt(teamSizeSlider.value);
    const avgCost = parseInt(costSlider.value);
    const efficiency = parseInt(efficiencySlider.value) / 100;

    teamSizeVal.textContent = `${teamSize} Employees`;
    costVal.textContent = `$${avgCost.toLocaleString()} / yr`;
    efficiencyVal.textContent = `${efficiency * 100}% Efficiency`;

    const totalPayroll = teamSize * avgCost;
    const netSavings = Math.round(totalPayroll * efficiency * 0.25);
    const totalHoursSaved = Math.round(teamSize * 2000 * efficiency * 0.2);
    const paybackDays = Math.max(14, Math.round(90 - (efficiency * 100 * 1.2)));

    calcSavings.textContent = `$${netSavings.toLocaleString()}`;
    calcHours.textContent = `${totalHoursSaved.toLocaleString()} hrs`;
    calcPayback.textContent = `${paybackDays} Days`;
  }

  [teamSizeSlider, costSlider, efficiencySlider].forEach(slider => {
    slider.addEventListener('input', calculateROI);
  });

  calculateROI();
}

// FAQ Accordion Handler
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// Booking Modal Handler
function initModal() {
  const modal = document.getElementById('demo-modal');
  const openBtns = document.querySelectorAll('.open-demo-modal');
  const closeBtn = document.getElementById('modal-close-btn');

  openBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modal.classList.add('active');
    });
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
}

function handleFormSubmit() {
  const form = document.getElementById('demo-booking-form');
  const successMsg = document.getElementById('modal-success-msg');

  form.style.display = 'none';
  successMsg.style.display = 'block';
}

// Hero Mockup Sidebar Interactivity
function initMockupSidebar() {
  const menuItems = document.querySelectorAll('.sidebar-menu .menu-item');
  menuItems.forEach(item => {
    item.addEventListener('click', () => {
      menuItems.forEach(m => m.classList.remove('active'));
      item.classList.add('active');
    });
  });
}
