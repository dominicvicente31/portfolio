// Mail form: sends via FormSubmit's AJAX endpoint to [data-to]. On failure, offers a
// prefilled mailto: link so the message is never lost.
document.querySelectorAll<HTMLFormElement>('[data-mail]').forEach((form) => {
  const to = form.dataset.to!;
  const status = form.querySelector<HTMLElement>('.mail__status')!;
  const send = form.querySelector<HTMLButtonElement>('.mail__send')!;
  const name = form.elements.namedItem('name') as HTMLInputElement;
  const email = form.elements.namedItem('email') as HTMLInputElement;
  const message = form.elements.namedItem('message') as HTMLTextAreaElement;
  const count = form.querySelector<HTMLElement>('[data-count]')!;

  const setStatus = (text: string, kind = '') => {
    status.className = `mail__status ${kind && `is-${kind}`}`;
    status.textContent = text;
  };

  // Live character count; Ctrl/⌘ + Enter sends.
  message.addEventListener('input', () => (count.textContent = String(message.value.length)));
  message.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) form.requestSubmit();
  });
  form.addEventListener('input', (e) => {
    (e.target as HTMLElement).classList.remove('is-invalid');
    if (status.classList.contains('is-error')) setStatus('');
  });

  const problems = () =>
    (
      [
        [name, 'Please add your name.'],
        [email, 'Please add a valid email so I can reply.'],
        [message, 'Your message needs at least 10 characters.'],
      ] as const
    ).filter(([el]) => !el.checkValidity() || !el.value.trim());

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const invalid = problems();
    form.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
    if (invalid.length) {
      invalid.forEach(([el]) => el.classList.add('is-invalid'));
      invalid[0][0].focus();
      return setStatus(invalid[0][1], 'error');
    }

    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const from = { name: data.name.trim(), email: data.email.trim() };
    const subject = `[Portfolio · ${data.topic}] Message from ${from.name}`;
    if (data._honey) return setStatus('Thanks! Your message is on its way.', 'ok'); // bot

    send.disabled = true;
    setStatus('Sending…');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${to}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...from,
          topic: data.topic,
          message: data.message.trim(),
          _subject: subject,
          _replyto: from.email,
          _template: 'table',
          _captcha: 'false',
        }),
        signal: AbortSignal.timeout(15000),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) !== 'true') throw new Error(json.message || String(res.status));

      form.reset();
      count.textContent = '0';
      setStatus(`Thanks, ${from.name.split(' ')[0]}! Your message is on its way. I'll reply to ${from.email}.`, 'ok');
    } catch {
      const body = `${data.message.trim()}\n\n— ${from.name} (${from.email})`;
      const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("Couldn't send right now. ", 'error');
      status.append(Object.assign(document.createElement('a'), { href, textContent: 'Open it in your email app instead →' }));
    } finally {
      send.disabled = false;
    }
  });
});
