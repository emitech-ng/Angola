// Mobile Navigation Toggle
const menuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const iconOpen = document.getElementById('icon-open');
const iconClose = document.getElementById('icon-close');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    iconOpen.classList.toggle('hidden');
    iconClose.classList.toggle('hidden');
  });
}

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    iconOpen.classList.remove('hidden');
    iconClose.classList.add('hidden');
  });
});

// Active Navigation Link Highlighting on Scroll
window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + 250;
  
  const sections = [
    { id: 'home', nav: 'nav-home' },
    { id: 'services', nav: 'nav-services' },
    { id: 'playground', nav: 'nav-playground' },
    { id: 'terminal', nav: 'nav-terminal' },
    { id: 'estimator', nav: 'nav-estimator' },
    { id: 'work', nav: 'nav-work' },
    { id: 'testimonials', nav: 'nav-testimonials' },
    { id: 'faq', nav: 'nav-faq' }
  ];

  sections.forEach(sec => {
    const el = document.getElementById(sec.id);
    const navEl = document.getElementById(sec.nav);
    if (!el || !navEl) return;

    const top = el.offsetTop;
    const height = el.offsetHeight;

    if (scrollPos >= top && scrollPos < top + height) {
      document.querySelectorAll('.nav-link').forEach(l => {
        l.classList.remove('text-crimson', 'font-semibold');
        l.classList.add('text-zinc-400');
      });
      navEl.classList.remove('text-zinc-400');
      navEl.classList.add('text-crimson', 'font-semibold');
    }
  });
});

// Project Inquiry Modal Controller
function openModal() {
  document.getElementById('inquiry-modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('inquiry-modal').classList.add('hidden');
}

function handleModalSubmit(event) {
  event.preventDefault();
  alert("Thank you! Your project inquiry has been received. I'll get back to you within 24 hours.");
  closeModal();
}

// Live Local Time Clock Badge
function updateLocalTime() {
  const timeElem = document.getElementById('local-time');
  if (!timeElem) return;
  
  const options = { timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
  const formatter = new Intl.DateTimeFormat([], options);
  timeElem.innerText = formatter.format(new Date()) + " WAT";
}
setInterval(updateLocalTime, 1000);
updateLocalTime();

// UI Component Playground Switcher
function switchPlaygroundTab(tabKey) {
  const panels = document.querySelectorAll('.playground-panel');
  panels.forEach(p => p.classList.add('hidden'));
  const targetPanel = document.getElementById('panel-' + tabKey);
  if (targetPanel) targetPanel.classList.remove('hidden');

  const tabs = ['metric', 'toggle', 'counter'];
  tabs.forEach(t => {
    const btn = document.getElementById('tab-' + t);
    if (!btn) return;
    if (t === tabKey) {
      btn.className = "px-3 py-1.5 rounded-md bg-crimson text-white transition";
    } else {
      btn.className = "px-3 py-1.5 rounded-md text-zinc-400 hover:text-white transition";
    }
  });
}

// Interactive Theme Switcher Logic for Playground
function setAccentTheme(themeName) {
  const status = document.getElementById('theme-status');
  if (!status) return;
  if(themeName === 'crimson') {
    status.innerText = "Current Theme: Crimson Obsidian";
    status.className = "text-xs text-crimson font-mono pt-1";
  } else if(themeName === 'emerald') {
    status.innerText = "Current Theme: Emerald Tech";
    status.className = "text-xs text-emerald-400 font-mono pt-1";
  } else if(themeName === 'indigo') {
    status.innerText = "Current Theme: Indigo Nebula";
    status.className = "text-xs text-indigo-400 font-mono pt-1";
  }
}

// Interactive Counter Logic for Playground
let playgroundCount = 0;
function adjustCounter(val) {
  playgroundCount += val;
  const countElem = document.getElementById('playground-count');
  if (countElem) countElem.innerText = playgroundCount;
}

// Interactive Developer Terminal CLI Logic
function handleTerminalCommand(event) {
  event.preventDefault();
  const inputElem = document.getElementById('terminal-input');
  const screenElem = document.getElementById('terminal-screen');
  if (!inputElem || !screenElem) return;

  const cmd = inputElem.value.trim().toLowerCase();
  if (!cmd) return;

  const userLine = document.createElement('p');
  userLine.innerHTML = `<span class="text-crimson font-bold">➜</span> <span class="text-zinc-500">~</span> <span class="text-white">${escapeHtml(inputElem.value)}</span>`;
  screenElem.appendChild(userLine);

  const responseLine = document.createElement('div');
  responseLine.className = "text-zinc-300 my-1 space-y-1";

  switch(cmd) {
    case 'help':
      responseLine.innerHTML = `
        <p class="text-zinc-400">Available commands:</p>
        <p><strong class="text-crimson">whoami</strong> - Brief professional bio</p>
        <p><strong class="text-crimson">skills</strong> - List core engineering stack</p>
        <p><strong class="text-crimson">projects</strong> - View highlighted works</p>
        <p><strong class="text-crimson">contact</strong> - Get direct connection links</p>
        <p><strong class="text-crimson">clear</strong> - Clear terminal screen</p>
      `;
      break;
    case 'whoami':
      responseLine.innerHTML = `<p>Atueyi Emmanuel — Software Engineer & Web Consultant with 3+ years of experience specializing in scalable web apps and high-performance MVPs.</p>`;
      break;
    case 'skills':
      responseLine.innerHTML = `<p class="text-crimson font-semibold">Stack:</p><p>Frontend: React, Next.js, TypeScript, Tailwind CSS</p><p>Backend: Node.js, Express, PostgreSQL, MongoDB, GraphQL</p>`;
      break;
    case 'projects':
      responseLine.innerHTML = `<p>1. PayFlow Dashboard (FinTech)</p><p>2. SwiftCart Storefront (E-Commerce)</p><p>Scroll down to the 'Selected Work' section for details!</p>`;
      break;
    case 'contact':
      responseLine.innerHTML = `<p>Email: <a href="mailto:atueyiemmanuel@gmail.com" class="text-crimson underline">atueyiemmanuel@gmail.com</a></p><p>WhatsApp / Phone: <a href="https://wa.me/2347043119870" target="_blank" class="text-whatsapp underline">+2347043119870</a></p>`;
      break;
    case 'clear':
      screenElem.innerHTML = '';
      inputElem.value = '';
      return;
    default:
      responseLine.innerHTML = `<p class="text-red-400">command not found: ${escapeHtml(cmd)}. Type <span class="text-white underline">help</span> for available commands.</p>`;
  }

  screenElem.appendChild(responseLine);
  inputElem.value = '';
  screenElem.scrollTop = screenElem.scrollHeight;
}

function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Cost Estimator Logic
function setProjectType(price, title, time, index) {
  const priceElem = document.getElementById('est-price');
  const timeElem = document.getElementById('est-time');
  if (priceElem) priceElem.innerText = '$' + price.toLocaleString();
  if (timeElem) timeElem.innerText = time;

  const buttons = document.querySelectorAll('#estimator-buttons button');
  buttons.forEach((btn, idx) => {
    if (idx === index) {
      btn.className = "p-4 rounded-xl bg-obsidian border border-crimson text-left transition proj-btn font-medium text-sm cursor-pointer";
    } else {
      btn.className = "p-4 rounded-xl bg-obsidian/60 border border-zinc-800 text-left transition proj-btn font-medium text-sm hover:border-crimson/50 cursor-pointer";
    }
  });
}

// Q2 Booking Urgency Countdown Timer
function updateCountdown() {
  const countdownElem = document.getElementById('countdown');
  if (!countdownElem) return;

  const targetDate = new Date().getTime() + (4 * 24 * 60 * 60 * 1000) + (12 * 60 * 60 * 1000);
  
  setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) return;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownElem.innerText = 
      String(days).padStart(2, '0') + "d " + 
      String(hours).padStart(2, '0') + "h " + 
      String(minutes).padStart(2, '0') + "m " + 
      String(seconds).padStart(2, '0') + "s";
  }, 1000);
}
updateCountdown();