// Public navigation, client list and enquiry links.
(() => {
  'use strict';
  const header = document.getElementById('main-header');
  const menu = document.getElementById('menu-control');
  const services = document.getElementById('services-control');
  const mobile = matchMedia('(max-width: 920px)');
  const expanded = button => button.getAttribute('aria-expanded') === 'true';
  const setOpen = (button, value) => button.setAttribute('aria-expanded', String(value));
  const close = () => {
    setOpen(services, false);
    setOpen(menu, false);
  };

  menu.addEventListener('click', () => {
    setOpen(services, false);
    setOpen(menu, !expanded(menu));
  });
  services.addEventListener('click', () => setOpen(services, !expanded(services)));
  mobile.addEventListener('change', close);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const button = expanded(services) ? services : menu;
    if (expanded(button)) {
      setOpen(button, false);
      button.focus();
    }
  });
  function dismiss(event) {
    if (!header.contains(event.target)) close();
    else if (!services.parentElement.contains(event.target)) setOpen(services, false);
  }
  document.addEventListener('focusin', dismiss);
  document.addEventListener('click', dismiss);
  const current = location.pathname.replace(/\.html$/, '').replace(/^\/index$/, '/');
  header.querySelectorAll('nav a').forEach(link => {
    if (link.pathname === current) link.setAttribute('aria-current', 'page');
    link.addEventListener('click', close);
  });
  document.getElementById('copyright-year').textContent = new Intl.DateTimeFormat('en-ZA', {
    timeZone:'Africa/Johannesburg', year:'numeric'
  }).format(new Date());

  const service = document.querySelector('#contact-form select[name="service"]');
  if (service) {
    const value = new URLSearchParams(location.search).get('service');
    const option = Array.from(service.options).find(item => item.value === value);
    if (option && !service.value) option.selected = true;
  }

  const question = document.getElementById('hr-question-title');
  if (question) {
    for (const id of ['hr-prev', 'hr-next']) {
      document.getElementById(id).addEventListener('click', () => {
        requestAnimationFrame(() => {
          const steps = document.getElementById('hr-assessment-steps');
          if (!steps.hidden) {
            question.focus({preventScroll:true});
            steps.scrollIntoView({block:'nearest'});
          }
        });
      });
    }
  }

  const logos = document.getElementById('client-logos');
  if (!logos) return;
  const [prev, next] = document.querySelectorAll('.client-controls button');
  const sync = () => {
    prev.disabled = logos.scrollLeft < 1;
    next.disabled = logos.scrollLeft + logos.clientWidth >= logos.scrollWidth - 1;
  };
  function move(direction) {
    const step = logos.children[1].offsetLeft - logos.children[0].offsetLeft;
    logos.scrollBy({
      left: direction * step * Math.max(1, Math.floor(logos.clientWidth / step)),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
  }
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  logos.addEventListener('scroll', sync, {passive:true});
  window.addEventListener('resize', sync);
  sync();
})();
