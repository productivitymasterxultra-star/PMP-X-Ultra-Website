
const features = [
  { name: 'Main Dashboard', icon: 'fa-solid fa-square-poll-horizontal', page: 'Main-Dashboard.html', description: 'Your central control hub for quick access to all productivity tools and insights.' },
  { name: 'Habit Tracker', icon: 'fa-solid fa-check-double', page: 'habit-tracker.html', description: 'Build lasting habits and monitor your daily streaks with visual progress tracking.' },
  { name: 'Task Manager', icon: 'fa-solid fa-list-check', page: 'task-manager.html', description: 'Organize tasks, set deadlines, and track progress across projects efficiently.' },
  { name: 'Pomodoro Timer', icon: 'fa-solid fa-stopwatch-20', page: 'pomodoro.html', description: 'Boost focus and productivity using structured Pomodoro work and rest sessions.' },
  { name: 'Goals Dashboard', icon: 'fa-solid fa-chart-line', page: 'goals-dashboard.html', description: 'Set and monitor your personal and professional goals with data-driven insights.' },
  { name: 'Tab Manager', icon: 'fa-solid fa-layer-group', page: 'tab-manager.html', description: 'Manage and organize your open browser tabs to keep your workspace clutter-free.' },
  { name: 'History Manager', icon: 'fa-solid fa-history', page: 'browser-history.html', description: 'Easily browse, search, and clean up your web activity history in one place.' },
  { name: 'Bookmark Manager', icon: 'fa-solid fa-bookmark', page: 'bookmark-manager.html', description: 'Organize bookmarks into folders with tags and quick access tools.' },
  { name: 'Event Countdown', icon: 'fa-solid fa-hourglass-half', page: 'event-countdown.html', description: 'Count down to your most important events and milestones with live timers.' },
  { name: 'Stopwatch', icon: 'fa-solid fa-stopwatch', page: 'stopwatch.html', description: 'Track time accurately for tasks, workouts, or productivity sessions.' },
  { name: 'Elite Daily Planner', icon: 'fa-solid fa-calendar-day', page: 'daily-planner.html', premium: true, description: 'Smart daily layouts with time-blocking, reminders, and AI task suggestions.' },
  { name: 'Sticky Notepad', icon: 'fa-solid fa-file-lines', page: 'notepad.html', premium: true, description: 'Take quick notes that stay synced across your sessions and devices.' },
  { name: 'Pro Scheduler', icon: 'fa-solid fa-calendar-days', page: 'scheduler.html', premium: true, description: 'AI-assisted scheduling that automatically finds the best times for your tasks.' },
  { name: 'Advanced To-Do List', icon: 'fa-solid fa-list', page: 'advanced-todo-list.html', premium: true, description: 'Organize tasks with subtasks, priorities, and smart auto-sorting.' },
  { name: 'Project Manager', icon: 'fa-solid fa-diagram-project', page: 'project-manager.html', premium: true, description: 'Plan and manage projects using Kanban and Gantt chart views.' },
  { name: 'Weekly Agenda', icon: 'fa-solid fa-calendar-week', page: 'weekly-agenda.html', premium: true, description: 'See your entire week’s goals, meetings, and focus blocks at a glance.' },
  { name: 'Priority Matrix Pro', icon: 'fa-solid fa-th-large', page: 'priority-matrix.html', premium: true, description: 'Use the Eisenhower Matrix to rank and drag tasks by urgency and importance.' },
  { name: 'Workload Balancer', icon: 'fa-solid fa-scale-balanced', page: 'workload-balancer.html', premium: true, description: 'Distribute tasks evenly and prevent burnout with intelligent workload balancing.' },
  { name: 'Routine Builder Pro', icon: 'fa-solid fa-repeat', page: 'routine-builder.html', premium: true, description: 'Design and automate repeatable routines with progress and habit scoring.' },
  { name: 'Milestone Tracker', icon: 'fa-solid fa-flag-checkered', page: 'milestone-tracker.html', premium: true, description: 'Visual progress tracking for major goals and achievements.' },
  { name: 'Productivity Heatmap', icon: 'fa-solid fa-fire', page: 'productivity-heatmap.html', premium: true, description: 'Visualize your focus patterns, productivity trends, and peak hours.' },
  { name: 'Elite Alarm Clock', icon: 'fa-solid fa-bullhorn', page: 'alarm-clock.html', premium: true, description: 'Smart alarms with adaptive snooze options and morning routine integrations.' }
];

const featuresGrid = document.getElementById('featuresGrid');

// updated card builder to use FA icons and link to pages
function addFeatureCard(f) {
  const { name, icon, page, premium } = f;
  const card = document.createElement('article');
  card.className = `feature-card ${premium ? 'feature-premium' : 'feature-free'}`;
  card.innerHTML = `
    <div class="feature-link" href="${page}" aria-label="${name}" style="text-decoration:none;color:inherit;display:block">
      <div class="feature-top" style="display:flex;align-items:center;gap:12px">
        <div class="feature-icon" aria-hidden="true"><i class="${icon}" style="font-size:20px;color:transparent"></i></div>
        <div class="feature-meta">
          <div class="feature-title">${name}</div>
          <div class="feature-sub">${premium ? 'Premium feature' : 'Free feature'}</div>
        </div>
        <div class="pill">${premium ? 'Premium' : 'Free'}</div>
      </div>

      <div class="feature-desc" hidden>${f.description ? f.description : 'This tool enhances your productivity with useful features.'}</div>
      <div style="display:flex;justify-content:flex-start;margin-top:8px">
        <button type="button" class="read-more" aria-expanded="false">Read more</button>
      </div>
    </div>
  `;
  // replace icon wrapper background with FA icon properly styled
  const iconWrapper = card.querySelector('.feature-icon');
  const iEl = iconWrapper.querySelector('i');
  // style icon color using gradient-like solid color
  if (premium) {
    iconWrapper.style.background = 'linear-gradient(90deg, rgba(255,0,255,0.12), rgba(109,139,255,0.08))';
    iEl.style.color = '#ff7bd4';
  } else {
    iconWrapper.style.background = 'linear-gradient(180deg, rgba(0,123,255,0.12), rgba(0,123,255,0.06))';
    iEl.style.color = '#007BFF';
  }
  featuresGrid.appendChild(card);

  // add read-more toggle behavior
  const readBtn = card.querySelector('.read-more');
  const desc = card.querySelector('.feature-desc');
  readBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const expanded = readBtn.getAttribute('aria-expanded') === 'true';
    readBtn.setAttribute('aria-expanded', String(!expanded));
    readBtn.textContent = expanded ? 'Read more' : 'Show less';

    if (!expanded) {
      // expand animation
      desc.hidden = false;
      const fullHeight = desc.scrollHeight + 'px';
      desc.style.maxHeight = fullHeight;
      desc.classList.add('expanded');
    } else {
      // collapse animation
      const currentHeight = desc.scrollHeight + 'px';
      desc.style.maxHeight = currentHeight; // fix jump
      requestAnimationFrame(() => {
        desc.style.maxHeight = '0px';
        desc.classList.remove('expanded');
      });
      setTimeout(() => { desc.hidden = true; }, 450);
    }
  });

  // intersection reveal animation
  card.style.opacity = 0;
  card.style.transform = 'translateY(18px)';
  revealOnScroll(card, 80);
}

// add revealOnScroll helper so feature cards animate into view
function revealOnScroll(element, offset = 80) {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
        entry.target.style.transition = 'opacity 420ms ease, transform 420ms ease';
        obs.unobserve(entry.target);
      }
    });
  }, { root: null, rootMargin: `0px 0px -${offset}px 0px`, threshold: 0.05 });
  io.observe(element);
}

// populate features from structured list
features.forEach(f => addFeatureCard(f));

/* Theme toggle */
const themeToggle = document.getElementById('themeToggle');
const rootBody = document.body;
function setTheme(t) {
  rootBody.classList.remove('theme-light', 'theme-dark');
  rootBody.classList.add(t);
  localStorage.setItem('pm_theme', t);
}
themeToggle.addEventListener('click', () => {
  const current = rootBody.classList.contains('theme-dark') ? 'theme-dark' : 'theme-light';
  setTheme(current === 'theme-dark' ? 'theme-light' : 'theme-dark');
});
const saved = localStorage.getItem('pm_theme') || 'theme-dark';
setTheme(saved);

/* Demo modal */
const demoModal = document.getElementById('demoModal');
const demoBtns = [document.getElementById('demoBtn'), document.getElementById('heroDemo')];
demoBtns.forEach(b => {
  if (b) b.addEventListener('click', () => openDemo());
});
document.getElementById('modalClose').addEventListener('click', closeDemo);
demoModal.addEventListener('click', (e) => { if (e.target === demoModal) closeDemo(); });

function openDemo() {
  demoModal.setAttribute('aria-hidden', 'false');
  // placeholder for future iframe embed
}
function closeDemo() {
  demoModal.setAttribute('aria-hidden', 'true');
}

/* Background canvas particles - lightweight */
const canvas = document.getElementById('bgCanvas');
let ctx, w, h, particles = [];

function resize() {
  canvas.width = canvas.clientWidth * devicePixelRatio;
  canvas.height = canvas.clientHeight * devicePixelRatio;
  w = canvas.width; h = canvas.height;
  if (ctx) ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}
function initCanvas() {
  if (!canvas) return;
  ctx = canvas.getContext('2d');
  resize();
  window.addEventListener('resize', debounce(resize, 120));
  for (let i = 0; i < 28; i++) particles.push(makeParticle());
  requestAnimationFrame(loop);
}
function makeParticle() {
  return {
    x: Math.random() * (canvas.clientWidth || 600),
    y: Math.random() * (canvas.clientHeight || 300),
    r: 6 + Math.random() * 24,
    vx: (Math.random() - 0.5) * 0.2,
    vy: (Math.random() - 0.5) * 0.2,
    hue: Math.random()
  };
}
function loop(t) {
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
  for (let p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    // bounce
    if (p.x < -40) p.x = canvas.clientWidth + 40;
    if (p.x > canvas.clientWidth + 40) p.x = -40;
    if (p.y < -40) p.y = canvas.clientHeight + 40;
    if (p.y > canvas.clientHeight + 40) p.y = -40;

    const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
    const a = p.hue;
    g.addColorStop(0, `rgba(${Math.floor(0 + a * 255)},${Math.floor(123 + a * 40)},${Math.floor(255 - a * 120)},0.18)`);
    g.addColorStop(1, `rgba(255,255,255,0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(loop);
}

/* small helpers */
function debounce(fn, t) { let id; return (...a) => { clearTimeout(id); id = setTimeout(() => fn(...a), t) } }
initCanvas();

/* Accessibility: reduce motion respects */
if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.glowing').forEach(e => e.style.animation = 'none');
  document.querySelectorAll('.feature-card, .price-card').forEach(e => e.style.transition = 'none');
}