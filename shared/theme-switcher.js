/**
 * Divine Healthcare Services - Dynamic Theme Switcher
 * Works across all 3 designs with 5 color themes each
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'divine-theme';

  function getThemeNames() {
    const meta = document.querySelector('meta[name="theme-names"]');
    if (meta) return meta.content.split(',').map(s => s.trim());
    return ['Theme 1', 'Theme 2', 'Theme 3', 'Theme 4', 'Theme 5'];
  }

  function getThemeColors() {
    const meta = document.querySelector('meta[name="theme-colors"]');
    if (meta) {
      try { return JSON.parse(meta.content); } catch (e) { /* fallback */ }
    }
    return [
      ['#0d3d24', '#c9a94e'],
      ['#0c2d48', '#d4af37'],
      ['#4a1526', '#d4a373'],
      ['#2d4a3e', '#b87333'],
      ['#1a1a2e', '#c0c0c0']
    ];
  }

  function createSwitcher() {
    const names = getThemeNames();
    const colors = getThemeColors();

    // Toggle button
    const toggle = document.createElement('button');
    toggle.className = 'theme-toggle-btn';
    toggle.setAttribute('aria-label', 'Open theme switcher');
    toggle.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>';

    // Panel
    const panel = document.createElement('div');
    panel.className = 'theme-panel';
    panel.innerHTML = `
      <div class="theme-panel-header">
        <span class="theme-panel-title">Color Theme</span>
        <button class="theme-panel-close" aria-label="Close theme switcher">&times;</button>
      </div>
      <div class="theme-panel-options">
        ${names.map((name, i) => `
          <button class="theme-option" data-theme="${i + 1}" aria-label="Switch to ${name}">
            <span class="theme-swatch">
              <span class="theme-swatch-half" style="background:${colors[i][0]}"></span>
              <span class="theme-swatch-half" style="background:${colors[i][1]}"></span>
            </span>
            <span class="theme-label">${name}</span>
          </button>
        `).join('')}
      </div>
    `;

    // Inject styles
    const style = document.createElement('style');
    style.textContent = `
      .theme-toggle-btn {
        position: fixed;
        bottom: 90px;
        left: 24px;
        z-index: 9998;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        border: 2px solid rgba(255,255,255,0.3);
        background: var(--primary, #0d3d24);
        color: #fff;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        transition: transform 0.3s, background 0.3s, box-shadow 0.3s;
      }
      .theme-toggle-btn:hover {
        transform: scale(1.1);
        box-shadow: 0 6px 20px rgba(0,0,0,0.3);
      }
      .theme-toggle-btn.active {
        transform: rotate(180deg) scale(1.1);
      }
      .theme-panel {
        position: fixed;
        bottom: 150px;
        left: 24px;
        z-index: 9999;
        background: #fff;
        border-radius: 16px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.15);
        padding: 0;
        width: 220px;
        opacity: 0;
        visibility: hidden;
        transform: translateY(10px) scale(0.95);
        transition: opacity 0.3s, transform 0.3s, visibility 0.3s;
        overflow: hidden;
      }
      .theme-panel.open {
        opacity: 1;
        visibility: visible;
        transform: translateY(0) scale(1);
      }
      .theme-panel-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 14px 16px 10px;
        border-bottom: 1px solid #eee;
      }
      .theme-panel-title {
        font-weight: 600;
        font-size: 14px;
        color: #333;
        letter-spacing: 0.3px;
      }
      .theme-panel-close {
        background: none;
        border: none;
        font-size: 20px;
        color: #999;
        cursor: pointer;
        padding: 0 4px;
        line-height: 1;
        transition: color 0.2s;
      }
      .theme-panel-close:hover { color: #333; }
      .theme-panel-options {
        padding: 12px 16px 16px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .theme-option {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 10px;
        border: 2px solid transparent;
        border-radius: 10px;
        background: #f8f8f8;
        cursor: pointer;
        transition: border-color 0.2s, background 0.2s, transform 0.2s;
      }
      .theme-option:hover {
        background: #f0f0f0;
        transform: translateX(3px);
      }
      .theme-option.active {
        border-color: var(--primary, #0d3d24);
        background: #f0f7f3;
      }
      .theme-swatch {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        overflow: hidden;
        display: flex;
        flex-shrink: 0;
        box-shadow: 0 2px 6px rgba(0,0,0,0.15);
      }
      .theme-swatch-half {
        width: 50%;
        height: 100%;
      }
      .theme-label {
        font-size: 13px;
        font-weight: 500;
        color: #444;
      }
      @media (max-width: 480px) {
        .theme-toggle-btn { bottom: 80px; left: 16px; width: 42px; height: 42px; }
        .theme-panel { bottom: 132px; left: 16px; width: 200px; }
      }
    `;
    document.head.appendChild(style);
    document.body.appendChild(toggle);
    document.body.appendChild(panel);

    // Load saved theme
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) applyTheme(parseInt(saved));
    updateActive();

    // Events
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = panel.classList.toggle('open');
      toggle.classList.toggle('active', isOpen);
    });

    panel.querySelector('.theme-panel-close').addEventListener('click', () => {
      panel.classList.remove('open');
      toggle.classList.remove('active');
    });

    panel.querySelectorAll('.theme-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = parseInt(btn.dataset.theme);
        applyTheme(t);
        updateActive();
      });
    });

    document.addEventListener('click', (e) => {
      if (!panel.contains(e.target) && !toggle.contains(e.target)) {
        panel.classList.remove('open');
        toggle.classList.remove('active');
      }
    });

    function applyTheme(n) {
      document.body.className = document.body.className.replace(/theme-\d/g, '').trim();
      if (n > 1) document.body.classList.add('theme-' + n);
      localStorage.setItem(STORAGE_KEY, n);
    }

    function updateActive() {
      const current = parseInt(localStorage.getItem(STORAGE_KEY)) || 1;
      panel.querySelectorAll('.theme-option').forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.dataset.theme) === current);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createSwitcher);
  } else {
    createSwitcher();
  }
})();
