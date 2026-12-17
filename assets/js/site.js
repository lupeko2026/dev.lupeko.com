// 1) 오른쪽 목차  2) 홈 매대 그림 전환  3) 홈 일정의 오늘 표시  4) 팀 칸반 담당자 필터
(() => {
  const rail = document.querySelector('.rail');
  if (rail) {
    const heads = [...document.querySelectorAll('.main-content main h2[id], .main-content main h3[id]')].filter((h) => !h.closest('.log-raw'));
    if (heads.length > 2) {
      const box = rail.querySelector('details'), root = document.createElement('ul');
      const items = [];
      let sub = null;
      heads.forEach((h) => {
        const li = document.createElement('li'), a = document.createElement('a');
        a.href = '#' + encodeURIComponent(h.id);
        a.textContent = h.dataset.toc || h.textContent.trim();
        li.append(a);
        if (h.tagName === 'H2' || !sub) {
          root.append(li);
          sub = document.createElement('ul');
          sub.group = li;
          li.append(sub);
        } else sub.append(li);
        items.push({ h, a, group: sub.group });
      });
      root.querySelectorAll('ul:empty').forEach((u) => u.remove());
      rail.querySelector('nav').append(root);
      rail.hidden = false;

      const wide = matchMedia('(min-width: 75rem)');
      const fit = () => { box.open = wide.matches; };
      wide.addEventListener('change', fit);
      fit();
      // 넓은 화면에서는 키보드로도 목차가 접히지 않게
      box.querySelector('summary').addEventListener('click', (e) => { if (wide.matches) e.preventDefault(); });
      rail.addEventListener('click', (e) => { if (e.target.closest('a') && !wide.matches) box.open = false; });

      let last = null, queued = false;
      const spy = () => {
        queued = false;
        let cur = items[0];
        for (const i of items) { if (i.h.getBoundingClientRect().top <= 120) cur = i; else break; }
        if (cur === last) return;
        last = cur;
        items.forEach((i) => { i.a.removeAttribute('aria-current'); i.group.classList.toggle('open', i.group === cur.group); });
        cur.a.setAttribute('aria-current', 'true');
        if (wide.matches) {
          const r = cur.a.getBoundingClientRect(), b = rail.getBoundingClientRect();
          if (r.top < b.top + 40 || r.bottom > b.bottom - 20) rail.scrollTop += r.top - b.top - b.height / 3;
        }
      };
      addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(spy); } }, { passive: true });
      spy();
    }
  }

  const shelf = document.querySelector('.shelf');
  if (shelf) {
    const buttons = [...shelf.querySelectorAll('button[data-mode]')];
    buttons.forEach((b) => b.addEventListener('click', () => {
      shelf.dataset.mode = b.dataset.mode;
      buttons.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    }));
  }

  const team = document.querySelector('.team');
  if (team) {
    const LIMIT = 6, filters = [...team.querySelectorAll('.team-filter button')];
    const done = team.querySelector('[data-col="done"]');
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'team-more';
    if (done) done.append(more);
    let who = '', all = false;
    const draw = () => {
      filters.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.who === who)));
      team.querySelectorAll('[data-col]').forEach((col) => {
        const cards = [...col.querySelectorAll('.sprint-card')];
        const hit = cards.filter((c) => !who || c.dataset.who === who);
        const limit = col === done && !all ? LIMIT : Infinity;
        cards.forEach((c) => { c.hidden = true; });
        hit.slice(0, limit).forEach((c) => { c.hidden = false; });
        col.querySelector('.count').textContent = hit.length;
        col.querySelector('.sprint-empty').hidden = hit.length > 0;
        if (col === done) {
          more.hidden = hit.length <= LIMIT;
          more.textContent = all ? '최근 작업만 보기' : `이전 작업 ${hit.length - LIMIT}건 더 보기`;
        }
      });
      team.querySelectorAll('.day').forEach((day) => {
        const rows = [...day.querySelectorAll('section[data-who]')];
        rows.forEach((r) => { r.hidden = !!who && r.dataset.who !== who; });
        day.hidden = !!who && rows.every((r) => r.hidden);
      });
    };
    filters.forEach((b) => b.addEventListener('click', () => { who = b.dataset.who; all = false; draw(); }));
    more.addEventListener('click', () => { all = !all; draw(); });
    draw();
  }

  // 접어 둔 원본 안의 제목으로 들어오면(검색 결과 등) 펼쳐서 보여준다
  const reveal = () => {
    const target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!target || !target.closest('.log-raw')) return;
    for (let d = target.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
    target.scrollIntoView();
  };
  addEventListener('hashchange', reveal);
  reveal();

  const plan = document.querySelector('.plan[data-start]');
  if (plan) {
    const day = (s) => { const [y, m, d] = s.split('.').map(Number); return Date.UTC(y, m - 1, d) / 864e5; };
    const now = new Date(), today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5;
    const start = day(plan.dataset.start), total = day(plan.dataset.end) - start + 1, nth = today - start + 1;
    if (nth >= 1 && nth <= total) {
      const mark = plan.querySelector('.plan-today');
      mark.style.setProperty('--at', ((nth - 0.5) / total * 100).toFixed(2) + '%');
      mark.querySelector('span').textContent = `오늘, ${total}일 중 ${nth}일째`;
      mark.classList.toggle('late', nth / total > 0.75);
      mark.hidden = false;
    }
  }
})();
