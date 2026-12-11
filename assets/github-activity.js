'use strict';
(function () {
  const container = document.getElementById('gh-contribution-widget');
  if (!container) return;

  const isFa = document.documentElement.lang.toLowerCase().startsWith('fa');
  const dataUrl = container.getAttribute('data-src') || './data/contributions.json';

  const copy = isFa
    ? {
        title: 'GitHub Contribution Activity',
        less: 'کمتر',
        more: 'بیشتر',
        profile: 'مشاهده فعالیت‌های من در GitHub',
        pending: 'تقویم مشارکت‌های روزانه (شامل مشارکت‌های ناشناس مخازن خصوصی) پس از اجرای اولین همگام‌سازی در GitHub Actions نمایش داده می‌شود.',
        summary: (total, days) =>
          `${total.toLocaleString('fa-IR')} مشارکت ثبت‌شده در ${days.toLocaleString('fa-IR')} روز فعال (۱۲ ماه گذشته)`,
        updated: (d) => `به‌روزرسانی: ${d}`,
        tip: (count, dateStr) =>
          count === 0
            ? `بدون مشارکت ثبت‌شده — ${dateStr}`
            : `${count.toLocaleString('fa-IR')} مشارکت — ${dateStr}`
      }
    : {
        title: 'GitHub Contribution Activity',
        less: 'Less',
        more: 'More',
        profile: 'View my activity on GitHub',
        pending: 'Daily contribution activity (including anonymized private repository contributions) will appear here once the GitHub Actions sync runs.',
        summary: (total, days) =>
          `${total.toLocaleString('en-US')} contributions across ${days.toLocaleString('en-US')} active days (last 12 months)`,
        updated: (d) => `Updated: ${d}`,
        tip: (count, dateStr) =>
          count === 0
            ? `No recorded contributions — ${dateStr}`
            : `${count.toLocaleString('en-US')} contribution${count > 1 ? 's' : ''} — ${dateStr}`
      };

  const fullDateFormatter = new Intl.DateTimeFormat(
    isFa ? 'fa-IR-u-ca-persian' : 'en-US',
    { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }
  );

  const monthFormatter = new Intl.DateTimeFormat(
    isFa ? 'fa-IR-u-ca-persian' : 'en-US',
    { month: 'short', timeZone: 'UTC' }
  );

  function parseUtcDate(isoDate) {
    const [y, m, d] = isoDate.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d));
  }

  function formatDate(isoDate) {
    return fullDateFormatter.format(parseUtcDate(isoDate));
  }

  const tooltip = document.createElement('div');
  tooltip.className = 'gh-tooltip';
  document.body.appendChild(tooltip);

  function showTip(el, text) {
    tooltip.textContent = text;
    tooltip.classList.add('is-visible');
    const rect = el.getBoundingClientRect();
    const tipRect = tooltip.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - tipRect.width / 2;
    left = Math.max(8, Math.min(window.innerWidth - tipRect.width - 8, left));
    const top = Math.max(8, rect.top - tipRect.height - 8);
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  }

  function hideTip() {
    tooltip.classList.remove('is-visible');
  }

  const ghSvg = '<svg class="gh-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>';

  function buildFooter(updatedAt) {
    const foot = document.createElement('div');
    foot.className = 'gh-activity-foot';

    const legend = document.createElement('div');
    legend.className = 'gh-legend';
    legend.innerHTML = `
      <span>${copy.less}</span>
      <span class="gh-legend-box" data-level="0"></span>
      <span class="gh-legend-box" data-level="1"></span>
      <span class="gh-legend-box" data-level="2"></span>
      <span class="gh-legend-box" data-level="3"></span>
      <span class="gh-legend-box" data-level="4"></span>
      <span>${copy.more}</span>
    `;

    const link = document.createElement('a');
    link.className = 'gh-cta';
    link.href = 'https://github.com/amiremadi';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.innerHTML = `${ghSvg}<span>${copy.profile}</span><span aria-hidden="true">↗</span>`;

    if (updatedAt) {
      const stamp = document.createElement('span');
      stamp.textContent = copy.updated(formatDate(updatedAt.slice(0, 10)));
      legend.appendChild(document.createTextNode(' · '));
      legend.appendChild(stamp);
    }

    foot.append(legend, link);
    return foot;
  }

  fetch(dataUrl, { cache: 'no-cache' })
    .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
    .then((data) => {
      const hasWeeks = Array.isArray(data.weeks) && data.weeks.length > 0;

      const head = document.createElement('div');
      head.className = 'gh-activity-head';

      const titleEl = document.createElement('h3');
      titleEl.className = 'gh-activity-title';
      titleEl.dir = 'ltr';
      titleEl.textContent = copy.title;

      const metaEl = document.createElement('span');
      metaEl.className = 'gh-activity-meta';
      if (hasWeeks) {
        metaEl.textContent = copy.summary(data.totalContributions || 0, data.activeDays || 0);
      }

      head.append(titleEl, metaEl);
      container.innerHTML = '';
      container.appendChild(head);

      if (hasWeeks) {
        const scroll = document.createElement('div');
        scroll.className = 'gh-graph-scroll';

        const wrap = document.createElement('div');
        wrap.className = 'gh-graph-wrap';

        const monthsRow = document.createElement('div');
        monthsRow.className = 'gh-graph-months';
        monthsRow.setAttribute('aria-hidden', 'true');

        const grid = document.createElement('div');
        grid.className = 'gh-graph-grid';
        grid.setAttribute('role', 'img');
        grid.setAttribute('aria-label', copy.title);

        let lastMonth = '';
        data.weeks.forEach((week) => {
          const monthCell = document.createElement('span');
          monthCell.className = 'gh-graph-month';
          if (week.length > 0) {
            const mLabel = monthFormatter.format(parseUtcDate(week[0].date));
            if (mLabel !== lastMonth) {
              monthCell.textContent = mLabel;
              lastMonth = mLabel;
            }
          }
          monthsRow.appendChild(monthCell);

          const weekCol = document.createElement('div');
          weekCol.className = 'gh-graph-week';
          week.forEach((day) => {
            const cell = document.createElement('span');
            cell.className = 'gh-graph-day';
            cell.dataset.level = String(day.level || 0);
            cell.tabIndex = 0;
            const label = copy.tip(day.count || 0, formatDate(day.date));
            cell.setAttribute('aria-label', label);
            cell.addEventListener('mouseenter', () => showTip(cell, label));
            cell.addEventListener('focus', () => showTip(cell, label));
            cell.addEventListener('mouseleave', hideTip);
            cell.addEventListener('blur', hideTip);
            weekCol.appendChild(cell);
          });
          grid.appendChild(weekCol);
        });

        wrap.append(monthsRow, grid);
        scroll.appendChild(wrap);
        container.appendChild(scroll);
        scroll.scrollLeft = scroll.scrollWidth;
      } else {
        const note = document.createElement('p');
        note.className = 'gh-pending-note';
        note.textContent = copy.pending;
        container.appendChild(note);
      }

      container.appendChild(buildFooter(hasWeeks ? data.updatedAt : null));
    })
    .catch(() => {
      container.innerHTML = '';
      const note = document.createElement('p');
      note.className = 'gh-pending-note';
      note.textContent = copy.pending;
      container.append(note, buildFooter(null));
    });
})();
