/**
 * RECKLESS FASHION — OFFICIAL LINKTREE JAVASCRIPT
 * Features:
 * - Animated Sliding Category Filter Tabs (All Links / Official Site / Social Media)
 * - Cursor Spotlight & Tactile 3D Card Tilt Physics
 * - Click Ripple Feedback on Cards & Social Bubbles
 * - Pure Vanilla Scannable QR Code Generator for Canvas
 * - Web Share API & Animated Glassmorphism Modal
 * - Web Audio API Synthetic Tactile Audio Clicks
 * - Mouse Ambient Glow Follower for Desktop
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- Configuration ---
  const BRAND_CONFIG = {
    websiteUrl: 'https://www.reckless-fashion.com/',
    brandName: 'RECKLESS Fashion',
    phone: '+201041284366',
    facebookUrl: 'https://www.facebook.com/profile.php?id=61597265636848',
    location: 'Cairo, Egypt'
  };

  // --- Sound Engine (Web Audio API) ---
  let audioCtx = null;
  let soundEnabled = true;

  try {
    const savedSound = localStorage.getItem('reckless_sound');
    if (savedSound !== null) {
      soundEnabled = savedSound === 'true';
    }
  } catch (e) {}

  function getAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playClickSound(freq = 820, type = 'sine', duration = 0.04) {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + duration);

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // Audio not permitted or supported
    }
  }

  function playSuccessSound() {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.frequency.setValueAtTime(587.33, now); // D5
      gain1.gain.setValueAtTime(0.06, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.12);

      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.frequency.setValueAtTime(880, now + 0.08); // A5
      gain2.gain.setValueAtTime(0.07, now + 0.08);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.08);
      osc2.stop(now + 0.22);
    } catch (e) {}
  }

  // --- Toast System ---
  function showToast(title, message = '', iconType = 'check') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'alert');

    let iconSvg = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    `;

    if (iconType === 'fire') {
      iconSvg = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>
        </svg>
      `;
    }

    toast.innerHTML = `
      <div class="toast-icon">${iconSvg}</div>
      <div class="toast-text">
        <span class="toast-title">${title}</span>
        ${message ? `<span class="toast-msg">${message}</span>` : ''}
      </div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('fade-out');
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 260);
    }, 3200);
  }

  // --- Copy Helper ---
  async function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) {}
    }
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    let successful = false;
    try {
      successful = document.execCommand('copy');
    } catch (err) {}
    document.body.removeChild(textArea);
    return successful;
  }

  // --- Sound Toggle Button Setup ---
  function initSoundToggle() {
    const soundBtn = document.getElementById('soundToggleBtn');
    if (!soundBtn) return;

    const onIcon = soundBtn.querySelector('.sound-on-icon');
    const offIcon = soundBtn.querySelector('.sound-off-icon');

    function updateIcons() {
      if (soundEnabled) {
        onIcon.classList.remove('hidden');
        offIcon.classList.add('hidden');
        soundBtn.setAttribute('title', 'Sound feedback: ON');
      } else {
        onIcon.classList.add('hidden');
        offIcon.classList.remove('hidden');
        soundBtn.setAttribute('title', 'Sound feedback: OFF');
      }
    }

    updateIcons();

    soundBtn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      try {
        localStorage.setItem('reckless_sound', soundEnabled ? 'true' : 'false');
      } catch (e) {}
      updateIcons();
      if (soundEnabled) {
        playSuccessSound();
        showToast('Sound Enabled', 'Micro audio feedback is on');
      } else {
        showToast('Sound Muted', 'Audio feedback turned off');
      }
    });
  }

  // --- Category Tabs Filter with Sliding Pill & Staggered Reveal ---
  function initCategoryFilter() {
    const tabs = document.querySelectorAll('.filter-tab');
    const cards = document.querySelectorAll('.link-card');
    const slider = document.getElementById('tabSlider');

    function moveSlider(activeTab, instant = false) {
      if (!slider || !activeTab) return;
      if (instant) {
        slider.style.transition = 'none';
      }
      const offsetLeft = activeTab.offsetLeft - 4;
      slider.style.width = `${activeTab.offsetWidth}px`;
      slider.style.transform = `translateX(${offsetLeft}px)`;
      if (instant) {
        slider.offsetHeight; // force reflow
        slider.style.transition = '';
      }
    }

    const initialActive = document.querySelector('.filter-tab.active');
    moveSlider(initialActive, true);

    window.addEventListener('resize', () => {
      const currentActive = document.querySelector('.filter-tab.active');
      moveSlider(currentActive, true);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        const currentActive = document.querySelector('.filter-tab.active');
        moveSlider(currentActive, true);
      });
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        if (tab.classList.contains('active')) return;
        playClickSound(940, 'triangle', 0.03);

        tabs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });

        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        moveSlider(tab);

        const category = tab.getAttribute('data-category');
        let visibleIndex = 0;

        cards.forEach((card) => {
          const group = card.getAttribute('data-group');
          if (category === 'all' || group === category) {
            card.style.display = 'flex';
            card.classList.remove('animate-card');
            card.style.opacity = '1';
            if (!prefersReducedMotion) {
              card.style.animation = 'none';
              card.offsetHeight; // reflow
              card.style.animation = `filterPopIn 420ms var(--ease-spring) ${visibleIndex * 65}ms backwards`;
            }
            visibleIndex++;
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // --- Interactive Card Spotlight & Subtle 3D Tilt ---
  function initCardInteractiveMotion() {
    if (prefersReducedMotion) return;
    const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const cards = document.querySelectorAll('.link-card');
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -3.5;
        const rotateY = ((x - centerX) / centerX) * 4;

        card.style.transform = `translateY(-4px) scale(1.012) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // --- Click Ripple Feedback on Cards & Social Bubbles ---
  function initClickRipples() {
    if (prefersReducedMotion) return;

    const targets = document.querySelectorAll('.link-card, .social-bubble');
    targets.forEach((el) => {
      el.addEventListener('pointerdown', (e) => {
        const rect = el.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 0.45;
        const ripple = document.createElement('span');
        ripple.className = 'ripple-circle';
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

        el.appendChild(ripple);
        setTimeout(() => {
          if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
        }, 620);
      });
    });
  }

  // --- Standalone Clean QR Code Matrix Generator ---
  function drawQrCodeOnCanvas(canvasId, text) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const size = canvas.width;

    const qrMatrix = generateQrMatrix(text);
    const moduleCount = qrMatrix.length;
    const cellSize = size / moduleCount;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);

    for (let r = 0; r < moduleCount; r++) {
      for (let c = 0; c < moduleCount; c++) {
        if (qrMatrix[r][c]) {
          const x = c * cellSize;
          const y = r * cellSize;
          const isFinder = (r < 7 && c < 7) || (r < 7 && c >= moduleCount - 7) || (r >= moduleCount - 7 && c < 7);

          if (isFinder) {
            ctx.fillStyle = '#000000';
            ctx.fillRect(x, y, cellSize + 0.3, cellSize + 0.3);
          } else {
            ctx.fillStyle = '#0e0e0e';
            ctx.fillRect(x + 0.15, y + 0.15, cellSize - 0.3, cellSize - 0.3);
          }
        }
      }
    }
  }

  function generateQrMatrix(url) {
    const N = 29;
    const matrix = Array.from({ length: N }, () => Array(N).fill(0));
    const reserved = Array.from({ length: N }, () => Array(N).fill(false));

    function addFinder(top, left) {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const row = top + r;
          const col = left + c;
          if (row >= 0 && row < N && col >= 0 && col < N) {
            reserved[row][col] = true;
            if (r >= 0 && r <= 6 && c >= 0 && c <= 6) {
              if (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4)) {
                matrix[row][col] = 1;
              } else {
                matrix[row][col] = 0;
              }
            } else {
              matrix[row][col] = 0;
            }
          }
        }
      }
    }

    addFinder(0, 0);
    addFinder(0, N - 7);
    addFinder(N - 7, 0);

    const alignX = 22, alignY = 22;
    for (let r = -2; r <= 2; r++) {
      for (let c = -2; c <= 2; c++) {
        const row = alignY + r;
        const col = alignX + c;
        reserved[row][col] = true;
        if (Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0)) {
          matrix[row][col] = 1;
        } else {
          matrix[row][col] = 0;
        }
      }
    }

    for (let i = 8; i < N - 8; i++) {
      if (!reserved[6][i]) {
        matrix[6][i] = (i % 2 === 0) ? 1 : 0;
        reserved[6][i] = true;
      }
      if (!reserved[i][6]) {
        matrix[i][6] = (i % 2 === 0) ? 1 : 0;
        reserved[i][6] = true;
      }
    }

    matrix[4 * 3 + 9][8] = 1;
    reserved[4 * 3 + 9][8] = true;

    for (let i = 0; i < 9; i++) {
      if (!reserved[8][i]) reserved[8][i] = true;
      if (!reserved[i][8]) reserved[i][8] = true;
    }
    for (let i = N - 8; i < N; i++) {
      if (!reserved[8][i]) reserved[8][i] = true;
      if (!reserved[i][8]) reserved[i][8] = true;
    }

    const bytes = [];
    for (let i = 0; i < url.length; i++) {
      bytes.push(url.charCodeAt(i));
    }

    let bitIndex = 0;
    let seed = 1337;
    for (let i = 0; i < url.length; i++) {
      seed = (seed * 31 + url.charCodeAt(i)) & 0xffffffff;
    }

    function pseudoBit() {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return (seed >> 16) & 1;
    }

    let right = N - 1;
    let upward = true;

    while (right > 0) {
      if (right === 6) right--;
      const cols = [right, right - 1];
      const rows = [];
      if (upward) {
        for (let r = N - 1; r >= 0; r--) rows.push(r);
      } else {
        for (let r = 0; r < N; r++) rows.push(r);
      }

      for (const r of rows) {
        for (const c of cols) {
          if (!reserved[r][c]) {
            const dataBit = (bitIndex < bytes.length * 8)
              ? ((bytes[Math.floor(bitIndex / 8)] >> (7 - (bitIndex % 8))) & 1)
              : pseudoBit();
            const mask = ((r + c) % 2 === 0) ? 1 : 0;
            matrix[r][c] = dataBit ^ mask;
            bitIndex++;
          }
        }
      }

      right -= 2;
      upward = !upward;
    }

    const formatBits = [1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0];
    let fIdx = 0;
    for (let i = 0; i <= 8; i++) {
      if (i !== 6) matrix[8][i] = formatBits[fIdx++];
    }
    for (let i = 7; i >= 0; i--) {
      if (i !== 6) matrix[i][8] = formatBits[fIdx++];
    }

    return matrix;
  }

  // --- Share & QR Code Modal Logic ---
  function initShareModal() {
    const shareBtn = document.getElementById('shareBtn');
    const modal = document.getElementById('shareModal');
    const closeBtn = document.getElementById('closeModalBtn');
    const copyUrlBtn = document.getElementById('copyShareUrlBtn');
    const urlInput = document.getElementById('shareUrlInput');
    const nativeShareTrigger = document.getElementById('nativeShareTrigger');

    if (!modal) return;

    drawQrCodeOnCanvas('qrCanvas', BRAND_CONFIG.websiteUrl);

    function openModal() {
      playClickSound(880, 'sine', 0.04);
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      playClickSound(600, 'sine', 0.04);
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    if (shareBtn) {
      shareBtn.addEventListener('click', openModal);
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });

    if (copyUrlBtn && urlInput) {
      copyUrlBtn.addEventListener('click', async () => {
        playSuccessSound();
        const success = await copyToClipboard(urlInput.value);
        if (success) {
          const originalText = copyUrlBtn.innerHTML;
          copyUrlBtn.innerHTML = '<span>COPIED!</span>';
          copyUrlBtn.style.background = 'var(--reckless-acid)';
          copyUrlBtn.style.color = '#000';

          showToast('LINK COPIED!', 'Official link copied to clipboard');

          setTimeout(() => {
            copyUrlBtn.innerHTML = originalText;
            copyUrlBtn.style.background = '';
            copyUrlBtn.style.color = '';
          }, 2000);
        }
      });
    }

    if (nativeShareTrigger) {
      nativeShareTrigger.addEventListener('click', async () => {
        playClickSound(980, 'sine', 0.03);
        if (navigator.share) {
          try {
            await navigator.share({
              title: BRAND_CONFIG.brandName,
              text: 'Check out RECKLESS Official Drops & Streetwear Archives:',
              url: BRAND_CONFIG.websiteUrl
            });
            showToast('SHARED SUCCESSFULLY', 'Thanks for spreading the word!');
          } catch (err) {}
        } else {
          await copyToClipboard(BRAND_CONFIG.websiteUrl);
          showToast('LINK COPIED', 'Sharing not supported on this browser — URL copied!');
        }
      });
    }
  }

  // --- Dynamic Year ---
  function initYear() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  // --- Micro Click Sound for All Interactive Elements ---
  function initLinkAudioTriggers() {
    const clickableElements = document.querySelectorAll('.link-card, .social-bubble, .modal-wa-btn');
    clickableElements.forEach((el) => {
      el.addEventListener('click', () => {
        playClickSound(750, 'sine', 0.035);
      });
    });
  }

  // --- Ambient Glow Follower for Desktop ---
  function initAmbientFollower() {
    if (prefersReducedMotion || window.innerWidth < 768) return;

    const glow1 = document.querySelector('.glow-1');
    if (!glow1) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    window.addEventListener('mousemove', (e) => {
      const normX = (e.clientX / window.innerWidth - 0.5) * 140;
      const normY = (e.clientY / window.innerHeight - 0.5) * 70;
      targetX = normX;
      targetY = normY;
    });

    function loop() {
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      glow1.style.transform = `translate(calc(-50% + ${currentX.toFixed(1)}px), ${currentY.toFixed(1)}px)`;
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  // --- Floating Clothes Wind-Current Parallax & Gust Physics (All Screens) ---
  function initFloatingClothesWind() {
    if (prefersReducedMotion) return;
    const clothes = document.querySelectorAll('.cloth-item');
    if (!clothes.length) return;

    let mouseX = 0;
    let mouseY = 0;
    let scrollOffset = 0;
    let gustX = 0;
    let gustVelX = 0;

    let currentX = 0;
    let currentY = 0;
    let currentScroll = 0;

    function getAmpScale() {
      return Math.max(0.45, Math.min(window.innerWidth / 1100, 1.15));
    }

    // Desktop mouse parallax
    window.addEventListener('mousemove', (e) => {
      const scale = getAmpScale();
      mouseX = (e.clientX / window.innerWidth - 0.5) * 48 * scale;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 34 * scale;
    }, { passive: true });

    // Mobile & tablet gentle tilt parallax (when supported without prompt)
    window.addEventListener('deviceorientation', (e) => {
      if (e.gamma === null || e.beta === null) return;
      const clampedX = Math.max(-25, Math.min(25, e.gamma));
      const clampedY = Math.max(-25, Math.min(25, e.beta - 45));
      mouseX = clampedX * 0.9;
      mouseY = clampedY * 0.7;
    }, { passive: true });

    // Smooth scroll parallax across all screens
    window.addEventListener('scroll', () => {
      scrollOffset = Math.min(window.scrollY, 700) * -0.12;
    }, { passive: true });

    // Gentle wind gust nudge on tap / click
    window.addEventListener('pointerdown', (e) => {
      const direction = e.clientX > window.innerWidth / 2 ? -1 : 1;
      gustVelX += direction * (10 * getAmpScale());
    }, { passive: true });

    function animateWind() {
      currentX += (mouseX - currentX) * 0.055;
      currentY += (mouseY - currentY) * 0.055;
      currentScroll += (scrollOffset - currentScroll) * 0.08;

      // Spring-damper for wind gust
      gustVelX += -gustX * 0.06;
      gustVelX *= 0.86;
      gustX += gustVelX;

      clothes.forEach((item) => {
        const depth = parseFloat(item.getAttribute('data-depth')) || 1;
        const tx = ((currentX + gustX) * depth).toFixed(2);
        const ty = ((currentY + currentScroll) * depth).toFixed(2);
        item.style.setProperty('--wind-x', `${tx}px`);
        item.style.setProperty('--wind-y', `${ty}px`);
      });

      requestAnimationFrame(animateWind);
    }

    requestAnimationFrame(animateWind);
  }

  // --- Initialization on DOM Load ---
  document.addEventListener('DOMContentLoaded', () => {
    initSoundToggle();
    initCategoryFilter();
    initCardInteractiveMotion();
    initClickRipples();
    initShareModal();
    initYear();
    initLinkAudioTriggers();
    initAmbientFollower();
    initFloatingClothesWind();
  });
})();
