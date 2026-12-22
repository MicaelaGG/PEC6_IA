document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  requestAnimationFrame(() => document.body.classList.add('is-loaded'));

  /* ---------- Header scroll state ---------- */
  const header = document.querySelector('.site-header');
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav && header) {
    const closeMenu = () => {
      nav.classList.remove('is-open');
      toggle.classList.remove('is-open');
      header.classList.remove('is-menu-open');
      toggle.setAttribute('aria-expanded', 'false');
    };
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.classList.toggle('is-open', open);
      header.classList.toggle('is-menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  /* ---------- Custom cursor ---------- */
  const cursor = document.querySelector('.cursor');
  if (cursor && finePointer && !reduceMotion) {
    document.documentElement.classList.add('has-cursor');
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;

    document.addEventListener('mousemove', (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      cursor.classList.add('is-active');
    });

    const followCursor = () => {
      currentX = targetX;
      currentY = targetY;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(followCursor);
    };
    followCursor();

    document.querySelectorAll('a, button, [data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
    });
  } else if (cursor) {
    cursor.remove();
  }

  /* ---------- Reveal on scroll ---------- */
  const revealElements = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Parallax ---------- */
  const parallaxElements = Array.from(document.querySelectorAll('[data-parallax]'));
  if (parallaxElements.length && !reduceMotion) {
    let ticking = false;
    const updateParallax = () => {
      const viewportHeight = window.innerHeight;
      parallaxElements.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax) || 0.05;
        const rect = el.getBoundingClientRect();
        const offset = (rect.top + rect.height / 2 - viewportHeight / 2) * speed;
        el.style.translate = `0 ${offset.toFixed(1)}px`;
      });
      ticking = false;
    };
    const requestParallax = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    };
    updateParallax();
    window.addEventListener('scroll', requestParallax, { passive: true });
    window.addEventListener('resize', requestParallax);
  }

  /* ---------- Magnetic elements ---------- */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      el.addEventListener('mousemove', (event) => {
        const rect = el.getBoundingClientRect();
        const mx = (event.clientX - rect.left - rect.width / 2) / rect.width;
        const my = (event.clientY - rect.top - rect.height / 2) / rect.height;
        el.style.translate = `${(mx * 10).toFixed(1)}px ${(my * 8).toFixed(1)}px`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.translate = '0 0';
      });
    });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq__item').forEach((item) => {
    const button = item.querySelector('.faq__q');
    const panel = item.querySelector('.faq__a');
    if (!button || !panel) return;

    button.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      document.querySelectorAll('.faq__item.is-open').forEach((other) => {
        if (other === item) return;
        other.classList.remove('is-open');
        const otherButton = other.querySelector('.faq__q');
        const otherPanel = other.querySelector('.faq__a');
        if (otherButton) otherButton.setAttribute('aria-expanded', 'false');
        if (otherPanel) otherPanel.style.maxHeight = '';
      });

      item.classList.toggle('is-open', !isOpen);
      button.setAttribute('aria-expanded', String(!isOpen));
      panel.style.maxHeight = !isOpen ? `${panel.scrollHeight}px` : '';
    });
  });

  /* ---------- Newsletter form ---------- */
  const form = document.querySelector('[data-newsletter]');
  if (form) {
    const message = document.querySelector('[data-newsletter-msg]');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const value = (input.value || '').trim();
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!message) return;
      if (!isValid) {
        message.textContent = 'Introduce un correo electrónico válido.';
        input.focus();
        return;
      }
      message.textContent = '¡Dentro! Te avisaremos antes que a nadie.';
      form.reset();
    });
  }

  /* ---------- Anatomy exploded view (scroll driven) ---------- */
  const anatomy = document.querySelector('[data-anatomy]');
  if (anatomy) {
    const parts = Array.from(anatomy.querySelectorAll('.a-part')).map((el) => ({
      el,
      ax: parseFloat(el.dataset.ax) || 0,
      ay: parseFloat(el.dataset.ay) || 0,
      ex: parseFloat(el.dataset.ex) || 0,
      ey: parseFloat(el.dataset.ey) || 0,
      rot: parseFloat(el.dataset.r) || 0
    }));
    const labels = Array.from(anatomy.querySelectorAll('.a-label'));
    const guide = anatomy.querySelector('.a-guide');
    const bar = anatomy.querySelector('.anatomy__bar span');
    const hint = anatomy.querySelector('.anatomy__hint');

    const renderAnatomy = (p) => {
      const scale = 1 - 0.16 * p;
      parts.forEach((part) => {
        const x = part.ax + part.ex * p;
        const y = part.ay + part.ey * p;
        part.el.setAttribute(
          'transform',
          `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(part.rot * p).toFixed(2)}) scale(${scale.toFixed(4)})`
        );
      });

      labels.forEach((label, index) => {
        const start = 0.5 + index * 0.025;
        const e = Math.min(1, Math.max(0, (p - start) / 0.25));
        label.style.opacity = e.toFixed(3);
        label.style.transform = `translateY(${((1 - e) * 14).toFixed(2)}px)`;
      });

      if (guide) guide.style.opacity = (p * 0.9).toFixed(3);
      if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
      if (hint) hint.style.opacity = Math.max(0, 1 - p * 5).toFixed(3);
    };

    if (reduceMotion) {
      renderAnatomy(1);
    } else {
      let target = 0;
      let current = 0;
      let rafId = null;

      const computeTarget = () => {
        const rect = anatomy.getBoundingClientRect();
        const total = anatomy.offsetHeight - window.innerHeight;
        target = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1;
      };

      const tick = () => {
        current += (target - current) * 0.12;
        if (Math.abs(target - current) < 0.0004) current = target;
        renderAnatomy(current);
        if (current !== target) {
          rafId = requestAnimationFrame(tick);
        } else {
          rafId = null;
        }
      };

      const kick = () => {
        computeTarget();
        if (rafId === null) rafId = requestAnimationFrame(tick);
      };

      computeTarget();
      current = target;
      renderAnatomy(current);
      window.addEventListener('scroll', kick, { passive: true });
      window.addEventListener('resize', kick);
    }
  }

  /* ---------- Hero canvas FX ---------- */
  const hexA = (hex, a) => {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  };

  const drawHome = (ctx, w, h, t) => {
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#050607';
    ctx.fillRect(0, 0, w, h);

    const blobs = [
      { x: 0.20, y: 0.72, r: 0.62, a: '#1d4ed8', b: '#0ea5e9', dx: 0.10, dy: 0.07, sx: 0.00011, sy: 0.00013, p: 0.0, al: 0.95 },
      { x: 0.82, y: 0.28, r: 0.40, a: '#d4ff4f', b: '#84cc16', dx: 0.08, dy: 0.10, sx: 0.00013, sy: 0.00009, p: 1.4, al: 0.85 },
      { x: 0.58, y: 0.12, r: 0.46, a: '#38bdf8', b: '#1e40af', dx: 0.12, dy: 0.05, sx: 0.00009, sy: 0.00012, p: 2.5, al: 0.8 },
      { x: 0.72, y: 0.84, r: 0.30, a: '#e6ff8a', b: '#65a30d', dx: 0.07, dy: 0.07, sx: 0.00016, sy: 0.00014, p: 0.8, al: 0.8 },
      { x: 0.40, y: 0.46, r: 0.52, a: '#ffffff', b: '#93c5fd', dx: 0.15, dy: 0.08, sx: 0.00007, sy: 0.00011, p: 3.1, al: 0.32 },
    ];
    ctx.globalCompositeOperation = 'screen';
    for (const bl of blobs) {
      const cx = w * (bl.x + Math.sin(t * bl.sx + bl.p) * bl.dx);
      const cy = h * (bl.y + Math.cos(t * bl.sy + bl.p * 1.3) * bl.dy);
      const rad = Math.max(w, h) * bl.r * (0.92 + 0.08 * Math.sin(t * 0.00018 + bl.p));
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, hexA(bl.a, bl.al));
      g.addColorStop(0.45, hexA(bl.b, bl.al * 0.45));
      g.addColorStop(1, hexA(bl.b, 0));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }

    const sw = ((t * 0.000045) % 1 + 1) % 1;
    const sx = w * (sw * 1.6 - 0.3);
    ctx.save();
    ctx.translate(sx, h * 0.5);
    ctx.rotate(-0.45);
    const mg = ctx.createLinearGradient(-w * 0.18, 0, w * 0.18, 0);
    mg.addColorStop(0, 'rgba(255,255,255,0)');
    mg.addColorStop(0.45, 'rgba(255,255,255,0.055)');
    mg.addColorStop(0.5, 'rgba(255,255,255,0.12)');
    mg.addColorStop(0.55, 'rgba(255,255,255,0.055)');
    mg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = mg;
    ctx.fillRect(-w, -h * 1.5, w * 2, h * 3);
    ctx.restore();

    ctx.globalCompositeOperation = 'source-over';
    const ln = 54;
    for (let i = 0; i < ln; i++) {
      const off = (i / ln) * h;
      const yy = (off + Math.sin(t * 0.0002 + i * 0.7) * 3 + h) % h;
      ctx.fillStyle = i % 5 === 0 ? 'rgba(212,255,79,0.05)' : 'rgba(190,215,255,0.035)';
      ctx.fillRect(0, yy, w, 1);
    }

    const lg = ctx.createLinearGradient(0, 0, w * 0.62, 0);
    lg.addColorStop(0, 'rgba(5,6,7,0.78)');
    lg.addColorStop(1, 'rgba(5,6,7,0)');
    ctx.fillStyle = lg;
    ctx.fillRect(0, 0, w, h);
    const vg = ctx.createLinearGradient(0, h * 0.55, 0, h);
    vg.addColorStop(0, 'rgba(5,6,7,0)');
    vg.addColorStop(1, 'rgba(5,6,7,0.72)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);
  };

  const drawProduct = (ctx, w, h, t) => {
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#05070b';
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = 'screen';
    const glow = (cx, cy, r, c0, c1) => {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, c0);
      g.addColorStop(1, c1);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    };
    glow(w * 0.72, h * 0.38, Math.max(w, h) * 0.5, 'rgba(37,99,235,0.34)', 'rgba(37,99,235,0)');
    glow(w * 0.16, h * 0.92, Math.max(w, h) * 0.42, 'rgba(212,255,79,0.16)', 'rgba(212,255,79,0)');
    ctx.globalCompositeOperation = 'source-over';

    const horizon = h * 0.68;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, horizon, w, h - horizon);
    ctx.clip();
    ctx.lineWidth = 1;
    const vpx = w * 0.5;
    for (let i = -14; i <= 14; i++) {
      const xb = vpx + i * w * 0.09;
      ctx.strokeStyle = i % 4 === 0 ? 'rgba(212,255,79,0.16)' : 'rgba(120,170,255,0.13)';
      ctx.beginPath();
      ctx.moveTo(vpx + i * w * 0.011, horizon);
      ctx.lineTo(xb, h + 10);
      ctx.stroke();
    }
    const speed = ((t * 0.00012) % 1 + 1) % 1;
    for (let k = 0; k < 16; k++) {
      const z = (k + speed) / 16;
      const yy = horizon + Math.pow(z, 2.4) * (h - horizon) * 1.15;
      ctx.strokeStyle = `rgba(120,170,255,${0.05 + z * 0.16})`;
      ctx.beginPath();
      ctx.moveTo(0, yy);
      ctx.lineTo(w, yy);
      ctx.stroke();
    }
    ctx.restore();

    const ox = w * 0.7, oy = h * 0.42;
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 6; i++) {
      const prog = ((t * 0.00009 + i / 6) % 1 + 1) % 1;
      const rad = prog * Math.min(w, h) * 0.5;
      const alpha = (1 - prog) * 0.34;
      ctx.strokeStyle = i % 2 === 0 ? `rgba(212,255,79,${alpha})` : `rgba(96,165,250,${alpha})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(ox, oy, rad, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(-0.35);
    for (let i = 0; i < 3; i++) {
      const rx = Math.min(w, h) * (0.26 + i * 0.085);
      const ry = rx * (0.3 - i * 0.05);
      ctx.strokeStyle = i === 1 ? 'rgba(212,255,79,0.35)' : 'rgba(190,215,255,0.22)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, i * 0.5 + t * 0.00012, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    for (let i = 0; i < 70; i++) {
      const seed = i * 12.9898;
      const px = ((Math.sin(seed) * 43758.5453) % 1 + 1) % 1;
      const py0 = ((Math.sin(seed * 1.7) * 23421.631) % 1 + 1) % 1;
      const py = ((py0 - ((t * 0.000018 * (0.4 + (i % 5) * 0.2) + py0) % 1)) % 1 + 1) % 1;
      const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.0009 + i));
      ctx.fillStyle = i % 6 === 0 ? `rgba(212,255,79,${0.5 * tw})` : `rgba(190,215,255,${0.38 * tw})`;
      ctx.beginPath();
      ctx.arc(px * w, py * h, i % 9 === 0 ? 2 : 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalCompositeOperation = 'source-over';
    const vg = ctx.createLinearGradient(0, 0, w * 0.6, 0);
    vg.addColorStop(0, 'rgba(5,7,11,0.82)');
    vg.addColorStop(1, 'rgba(5,7,11,0)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);
    const bg2 = ctx.createLinearGradient(0, 0, 0, h);
    bg2.addColorStop(0, 'rgba(5,7,11,0.55)');
    bg2.addColorStop(0.25, 'rgba(5,7,11,0)');
    bg2.addColorStop(0.8, 'rgba(5,7,11,0)');
    bg2.addColorStop(1, 'rgba(5,7,11,0.6)');
    ctx.fillStyle = bg2;
    ctx.fillRect(0, 0, w, h);
  };

  document.querySelectorAll('canvas[data-fx]').forEach((canvas) => {
    const kind = canvas.dataset.fx;
    const draw = kind === 'home' ? drawHome : drawProduct;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, raf = null, inView = true;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(ctx, w, h, reduceMotion ? 4200 : performance.now());
    };
    resize();

    if (reduceMotion) {
      window.addEventListener('resize', resize);
      return;
    }

    const loop = (now) => {
      draw(ctx, w, h, now);
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (raf === null) raf = requestAnimationFrame(loop); };
    const stop = () => { if (raf !== null) { cancelAnimationFrame(raf); raf = null; } };

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        inView = entries[0].isIntersecting;
        if (inView && !document.hidden) start();
        else stop();
      }, { threshold: 0.01 }).observe(canvas);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) stop();
        else if (inView) start();
      });
    } else {
      start();
    }

    let rt;
    window.addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(resize, 120);
    });
  });
});
