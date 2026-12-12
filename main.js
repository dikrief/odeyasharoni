{
  const b = document.querySelector('.burger'), n = document.getElementById('nav');
  if (b && n) b.addEventListener('click', () => {
    const o = n.classList.toggle('open');
    b.setAttribute('aria-expanded', String(o));
  });

  const f = document.getElementById('cf');
  if (f) {
    const msg = f.elements.message, cnt = f.querySelector('.count'), err = f.querySelector('.err');
    msg.addEventListener('input', () => { cnt.textContent = msg.value.length + '/1000'; });
    const clean = s => String(s || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim();
    f.addEventListener('submit', e => {
      e.preventDefault();
      const bad = [];
      for (const k of ['name', 'phone', 'message']) {
        const el = f.elements[k];
        const ok = el.value.trim() && el.checkValidity();
        el.setAttribute('aria-invalid', String(!ok));
        if (!ok) bad.push(el);
      }
      if (!f.elements.consent.checked) bad.push(f.elements.consent);
      if (bad.length) { err.textContent = 'כדאי למלא את השדות המסומנים בכוכבית ולאשר את שליחת הפרטים.'; err.hidden = false; bad[0].focus(); return; }
      err.hidden = true;
      const v = k => clean(f.elements[k].value).slice(0, 1000);
      const lines = ['היי אודיה, הגעתי מהאתר של הפריה הדדית.', 'שם: ' + v('name'), 'טלפון: ' + v('phone')];
      if (v('email')) lines.push('אימייל: ' + v('email'));
      if (v('interest')) lines.push('מתעניינת ב: ' + v('interest'));
      lines.push('', v('message'));
      location.href = 'https://wa.me/972523367688?text=' + encodeURIComponent(lines.join('\n'));
    });
  }
}
