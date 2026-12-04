const S = window.SITE || {};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* mobile menu */
const toggle = $('#nav-toggle'), links = $('#nav-links');
if (toggle) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  links.addEventListener('click', e => { if (e.target.closest('a')) links.classList.remove('open'); });
}

/* image slots: show the image if the file exists, otherwise keep the placeholder */
$$('.slot img').forEach(img => {
  const slot = img.closest('.slot');
  const ok = () => slot.classList.add('has-image');
  img.addEventListener('error', () => img.remove());
  img.addEventListener('load', ok);
  if (img.complete) { if (img.naturalWidth) ok(); else img.remove(); }
});

/* fill config values: data-site="email" / data-href="mailto" etc. */
$$('[data-site]').forEach(el => { const v = S[el.dataset.site]; if (v) el.textContent = v; });
$$('[data-link="whatsapp"]').forEach(a => {
  a.href = 'https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(S.whatsappMessage || '');
  a.target = '_blank'; a.rel = 'noopener';
});
$$('[data-link="email"]').forEach(a => { a.href = 'mailto:' + S.email; a.textContent = S.email; });
$$('[data-link="phone"]').forEach(a => { a.href = 'tel:' + (S.phone || '').replace(/[^+\d]/g, ''); a.textContent = S.phone; });
$$('[data-link="ios"]').forEach(a => a.href = (S.downloadLinks || {}).ios || '#');
$$('[data-link="android"]').forEach(a => a.href = (S.downloadLinks || {}).android || '#');
const soc = $('#socials');
if (soc && S.social) soc.innerHTML = S.social.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`).join('');
$$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

/* FAQ accordion */
$$('.faq-item').forEach(item => {
  const btn = $('.faq-q', item);
  btn.addEventListener('click', () => {
    const open = !item.classList.contains('open');
    item.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
  });
});

/* contact form (front-end only: validates, then shows a confirmation) */
const form = $('#contact-form');
if (form) {
  const rules = {
    name: v => v.trim().length >= 2 || 'Please enter your name.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Please enter a valid email.',
    message: v => v.trim().length >= 10 || 'Please write at least 10 characters.'
  };
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    Object.keys(rules).forEach(k => {
      const f = form.elements[k], res = rules[k](f.value);
      const err = $('#err-' + k);
      f.classList.toggle('invalid', res !== true);
      err.textContent = res === true ? '' : res;
      if (res !== true) ok = false;
    });
    const st = $('#form-status');
    if (ok) {
      /* TODO (back-end later): send the form data to your server or email service here. */
      st.style.display = 'block';
      st.textContent = 'Thanks! Your message is ready. We will get back to you soon.';
      form.reset();
    } else st.style.display = 'none';
  });
}
