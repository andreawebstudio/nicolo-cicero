/* Dott. Nicolò Cicero — Osteopata | JavaScript essenziale */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     CONFIGURAZIONE FORM
     Il form resta NON OPERATIVO finché non viene impostato un endpoint
     sicuro (HTTPS) gestito da un sistema di invio autorizzato, con
     validazione lato server e protezione antispam.
     Esempio: const FORM_ENDPOINT = 'https://www.DOMINIO.it/api/consulenza';
     ------------------------------------------------------------------ */
  const FORM_ENDPOINT = '';

  document.documentElement.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Anno dinamico ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Header: separazione allo scroll ---------- */
  const header = document.getElementById('site-header');
  const onHeaderScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onHeaderScroll();
  window.addEventListener('scroll', onHeaderScroll, { passive: true });

  /* ---------- Menu mobile (burger) ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  const desktopMQ = window.matchMedia('(min-width: 1140px)');

  function setNav(open, returnFocus) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
    if (open) {
      const first = nav.querySelector('a');
      if (first) first.focus();
    } else if (returnFocus) {
      toggle.focus();
    }
  }
  toggle.addEventListener('click', () => setNav(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a') && !desktopMQ.matches) setNav(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) setNav(false, true);
  });
  nav.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !nav.classList.contains('is-open')) return;
    const links = nav.querySelectorAll('a');
    if (e.shiftKey && document.activeElement === links[0]) { e.preventDefault(); toggle.focus(); }
    else if (!e.shiftKey && document.activeElement === links[links.length - 1]) { e.preventDefault(); toggle.focus(); }
  });
  desktopMQ.addEventListener('change', (e) => { if (e.matches) setNav(false); });

  /* ---------- Voce di menu attiva ---------- */
  const navLinks = [...document.querySelectorAll('.nav-list a')];
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => {
          if (a.getAttribute('href') === '#' + entry.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Animazioni fade-up ---------- */
  const fades = document.querySelectorAll('.fade-up');
  if (reduce || !('IntersectionObserver' in window)) {
    fades.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    let heroIndex = 0;
    fades.forEach((el) => {
      if (el.closest('.hero')) {
        el.style.transitionDelay = (heroIndex++ * 70) + 'ms';
        requestAnimationFrame(() => el.classList.add('is-visible'));
      } else {
        io.observe(el);
      }
    });
  }

  /* ---------- Approccio: le parole chiave si "accendono" scorrendo ---------- */
  const principles = [...document.querySelectorAll('.principle')];
  if (principles.length) {
    if (reduce) {
      principles.forEach((p) => p.classList.add('is-lit'));
    } else {
      let pTick = false;
      const lightUp = () => {
        const line = window.innerHeight * 0.68;
        principles.forEach((p) => {
          p.classList.toggle('is-lit', p.getBoundingClientRect().top < line);
        });
        pTick = false;
      };
      window.addEventListener('scroll', () => {
        if (!pTick) { pTick = true; requestAnimationFrame(lightUp); }
      }, { passive: true });
      window.addEventListener('resize', lightUp);
      lightUp();
    }
  }

  /* ---------- Come funziona: percorso che si "disegna" con lo scroll ---------- */
  const journey = document.getElementById('journey');
  if (journey) {
    const track = journey.querySelector('.journey-track');
    const steps = [...journey.querySelectorAll('.journey-step')];
    const dots = steps.map((s) => s.querySelector('.journey-dot'));

    const update = () => {
      const vh = window.innerHeight;
      const t = track.getBoundingClientRect();
      const horizontal = t.width > t.height;
      let p;
      if (horizontal) {
        // desktop: la linea si riempie mentre la sezione attraversa il viewport
        p = (vh * 0.82 - t.top) / (vh * 0.45);
      } else {
        // mobile: la linea segue il punto di lettura (60% del viewport)
        p = (vh * 0.62 - t.top) / t.height;
      }
      p = Math.max(0, Math.min(1, p));
      journey.style.setProperty('--p', p.toFixed(4));

      const filled = horizontal ? t.left + t.width * p : t.top + t.height * p;
      dots.forEach((dot, i) => {
        const d = dot.getBoundingClientRect();
        const center = horizontal ? d.left + d.width / 2 : d.top + d.height / 2;
        steps[i].classList.toggle('is-active', filled >= center - 2);
      });
    };

    if (reduce) {
      journey.style.setProperty('--p', '1');
      steps.forEach((s) => s.classList.add('is-active'));
    } else {
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => { update(); ticking = false; });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      update();
    }
  }

  /* ---------- Servizi: pannello "Scopri di più" ---------- */
  document.querySelectorAll('.service-card').forEach((card) => {
    const more = card.querySelector('.service-more');
    const panel = card.querySelector('.service-panel');
    const close = card.querySelector('.service-close');
    if (!more || !panel) return;

    const open = () => {
      more.setAttribute('aria-expanded', 'true');
      panel.hidden = false;
      void panel.offsetHeight;
      panel.classList.add('is-open');
      close.focus({ preventScroll: true });
    };
    const shut = () => {
      more.setAttribute('aria-expanded', 'false');
      panel.classList.remove('is-open');
      const done = () => { if (more.getAttribute('aria-expanded') === 'false') panel.hidden = true; };
      if (reduce) done(); else setTimeout(done, 360);
      more.focus({ preventScroll: true });
    };
    more.addEventListener('click', open);
    close.addEventListener('click', shut);
    panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(); });
  });

  /* ---------- FAQ accordion (tutte chiuse all'avvio) ---------- */
  document.querySelectorAll('.faq-btn').forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isOpen));
      if (isOpen) {
        panel.classList.remove('is-open');
        const done = () => { if (btn.getAttribute('aria-expanded') === 'false') panel.hidden = true; };
        if (reduce) done(); else setTimeout(done, 360);
      } else {
        panel.hidden = false;
        void panel.offsetHeight;
        panel.classList.add('is-open');
      }
    });
  });

  /* ---------- Form richiesta consulenza ---------- */
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = document.getElementById('form-status');

  const rules = {
    nome: (v) => v.trim().length >= 2 || 'Inserisci il tuo nome e cognome.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Inserisci un indirizzo email valido.',
    telefono: (v) => !v.trim() || /^[+()\d\s.-]{6,20}$/.test(v.trim()) || 'Inserisci un numero di telefono valido oppure lascia il campo vuoto.',
    sede: (v) => !!v || 'Seleziona la sede preferita.',
    privacy: (_, el) => el.checked || 'Per procedere è necessario prendere visione dell\'informativa privacy.'
  };

  function validateField(el) {
    const rule = rules[el.name];
    if (!rule) return true;
    const result = rule(el.value, el);
    const errEl = document.getElementById(el.id + '-err');
    const ok = result === true;
    el.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (errEl) errEl.textContent = ok ? '' : result;
    return ok;
  }

  Object.keys(rules).forEach((name) => {
    const el = form.elements[name];
    el.addEventListener('blur', () => { if (el.value || el.type === 'checkbox') validateField(el); });
    el.addEventListener('change', () => { if (el.getAttribute('aria-invalid') === 'true') validateField(el); });
    el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') validateField(el); });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';

    let firstInvalid = null;
    Object.keys(rules).forEach((name) => {
      const el = form.elements[name];
      if (!validateField(el) && !firstInvalid) firstInvalid = el;
    });
    if (firstInvalid) { firstInvalid.focus(); return; }

    if (form.elements.website.value) return; // honeypot antispam

    // Nessun endpoint configurato: NESSUN invio e nessuna conferma simulata.
    if (!FORM_ENDPOINT) {
      status.innerHTML = 'L\'invio online del modulo non è ancora attivo: la tua richiesta <strong>non è stata inviata</strong>. Ti invito a riprovare più avanti.';
      return;
    }

    const btn = form.querySelector('.btn-submit');
    btn.disabled = true;
    btn.textContent = 'Invio in corso…';
    try {
      const data = Object.fromEntries(new FormData(form).entries());
      delete data.website;
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      form.reset();
      status.textContent = 'Grazie, la tua richiesta è stata inviata. Ti ricontatterò al più presto.';
    } catch (err) {
      status.textContent = 'Non è stato possibile inviare la richiesta. Riprova più tardi.';
    } finally {
      btn.disabled = false;
      btn.textContent = 'Richiedi una consulenza';
    }
  });
})();
