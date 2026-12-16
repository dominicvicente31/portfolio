// GitHub contribution graph. GitHub's own API needs a token, so this uses a public,
// CORS-enabled proxy of the same calendar data; it refreshes on every page load.
interface Day {
  date: string;
  count: number;
  level: number;
}

document.querySelectorAll<HTMLElement>('[data-gh-user]').forEach(async (box) => {
  const user = box.dataset.ghUser!;
  const total = box.querySelector<HTMLElement>('[data-gh-total]')!;
  const grid = box.querySelector<HTMLElement>('.activity__grid')!;
  const months = box.querySelector<HTMLElement>('.activity__months')!;
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`);
    if (!res.ok) throw new Error(String(res.status));
    const raw = (await res.json()) as { contributions: Day[] };
    if (!raw.contributions?.length) throw new Error('empty');
    // Third-party data goes into HTML below, so keep only well-formed values.
    const contributions = raw.contributions
      .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(String(d.date)))
      .map((d) => ({
        date: String(d.date),
        count: Math.max(0, Math.floor(Number(d.count)) || 0),
        level: Math.min(4, Math.max(0, Math.floor(Number(d.level)) || 0)),
      }));
    if (!contributions.length) throw new Error('empty');

    const sum = contributions.reduce((n, d) => n + d.count, 0);
    const active = contributions.filter((d) => d.count > 0).length;
    total.innerHTML = `<strong>${sum.toLocaleString()}</strong> contributions in the last year · ${active} active days`;

    const day = (iso: string) => new Date(`${iso}T00:00:00`);
    const fmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const monthFmt = new Intl.DateTimeFormat('en-US', { month: 'short' });

    // Pad the first column so rows line up with Sunday → Saturday, like GitHub.
    const lead = day(contributions[0].date).getDay();
    const cells: string[] = Array.from({ length: lead }, () => '<i class="is-pad"></i>');
    let lastMonth = -1;
    contributions.forEach((d, i) => {
      const week = Math.floor((i + lead) / 7);
      const date = day(d.date);
      const label = `${d.count || 'No'} contribution${d.count === 1 ? '' : 's'} on ${fmt.format(date)}`;
      cells.push(`<i data-l="${d.level}" style="--w:${week}" title="${label}"></i>`);
      // Label a month at the first week that starts in it (skip a cramped partial first week).
      if (date.getDate() <= 7 && date.getDay() === 0 && date.getMonth() !== lastMonth) {
        lastMonth = date.getMonth();
        months.insertAdjacentHTML('beforeend', `<span style="grid-column:${week + 1}">${monthFmt.format(date)}</span>`);
      }
    });
    grid.innerHTML = cells.join('');
    grid.setAttribute('aria-label', `GitHub contribution graph: ${sum} contributions in the last year`);

    // On narrow screens, start scrolled to the most recent weeks.
    const scroller = box.querySelector<HTMLElement>('.activity__scroll')!;
    scroller.scrollLeft = scroller.scrollWidth;
  } catch {
    total.innerHTML = `Couldn't load live activity right now. <a href="https://github.com/${user}" target="_blank" rel="noopener">View it on GitHub ↗</a>`;
    grid.remove();
    months.remove();
  }
});
