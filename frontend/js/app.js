document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initStepper();
  initMobileMenu();
  initNotifications();
  initCharts();
  initSearch();
  
  // Dynamic order integration toast
  const supplier = localStorage.getItem('lastAcceptedSupplier');
  if (supplier && (window.location.pathname.includes('dashboard.html') || window.location.pathname.includes('index.html'))) {
    setTimeout(() => {
      showToast(`🔔 Sourcing Alert: Active pending contract created with ${supplier}.`, 'info');
    }, 1000);
  }
});

function initTabs() {
  document.querySelectorAll('.tabs').forEach(tabGroup => {
    const tabs = tabGroup.querySelectorAll('.tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.dataset.tab;
        if (target) {
          const parent = tabGroup.parentElement;
          parent.querySelectorAll('.tab-content').forEach(tc => tc.classList.add('hidden'));
          const panel = parent.querySelector(`#${target}`);
          if (panel) panel.classList.remove('hidden');
        }
      });
    });
  });
}

function initStepper() {
  const stepperBtns = document.querySelectorAll('[data-step-target]');
  stepperBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = parseInt(btn.dataset.stepTarget);
      const stepper = document.querySelector('.stepper');
      if (!stepper) return;
      const items = stepper.querySelectorAll('.stepper-item');
      const lines = stepper.querySelectorAll('.stepper-line');
      const panels = document.querySelectorAll('.step-panel');

      items.forEach((item, i) => {
        item.classList.remove('active', 'completed');
        if (i < target) item.classList.add('completed');
        if (i === target) item.classList.add('active');
      });
      lines.forEach((line, i) => {
        line.classList.toggle('completed', i < target);
      });
      panels.forEach((panel, i) => {
        panel.classList.toggle('hidden', i !== target);
      });
    });
  });
}

function initMobileMenu() {
  const toggle = document.querySelector('.mobile-menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('mobile-open'));
  }
}

function initNotifications() {
  document.querySelectorAll('.notification-item').forEach(item => {
    item.addEventListener('click', () => item.classList.remove('unread'));
  });
  const markAll = document.querySelector('.mark-all-read');
  if (markAll) {
    markAll.addEventListener('click', () => {
      document.querySelectorAll('.notification-item.unread').forEach(i => i.classList.remove('unread'));
    });
  }
}

function initCharts() {
  document.querySelectorAll('.mini-chart').forEach(chart => {
    const bars = chart.querySelectorAll('.chart-bar');
    bars.forEach((bar, i) => {
      setTimeout(() => { bar.style.height = bar.dataset.value + '%'; }, i * 50);
    });
  });
}

function initSearch() {
  const searchInputs = document.querySelectorAll('.nav-search input, .hero-search input');
  searchInputs.forEach(input => {
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const v = input.value.trim();
        if (v) console.log('Search:', v);
      }
    });
  });
}

function formatCurrency(n) {
  return '₹' + Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

function showToast(msg, type = 'success') {
  const toast = document.createElement('div');
  toast.style.cssText = `position:fixed;bottom:24px;right:24px;padding:12px 20px;border-radius:8px;color:#fff;font-weight:600;font-size:14px;z-index:9999;box-shadow:0 4px 12px rgba(0,0,0,0.15);transition:all 0.3s;`;
  toast.style.background = type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6';
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 3000);
}
