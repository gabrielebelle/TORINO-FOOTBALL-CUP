/* ═══════════════════════════════════════════════════
   TFC — TORINO FOOTBALL CUP · script.js
   ═══════════════════════════════════════════════════ */

'use strict';

/* ─────────── SQUADRE ─────────── */
const TEAMS = [
  { id:1,  name:'PRIMO LEVI',       short:'GFC' },
  { id:2,  name:'CURIE VITTORINI',      short:'MU'  },
  { id:3,  name:'NATTA',    short:'SS'  },
  { id:4,  name:'PLANA',    short:'VAN' },
  { id:5,  name:'MAJORANA TORINO',   short:'PN'  },
  { id:6,  name:'SOMMEILLER', short:'CR'  },
  { id:7,  name:'MAJORANA MONCALIERI ',     short:'LC'  },
  { id:8,  name:'D AZEGLIO',    short:'BB'  },
  { id:9,  name:'CAIROLI',      short:'BP'  },
  { id:10, name:'SAFA',      short:'AUR' },
  { id:11, name:'COLOMBATTO',    short:'RP'  },
  { id:12, name:'EINSTEIN',  short:'FU'  },
];

/* ─────────── PARTITE ─────────── */
// status: 'done' | 'upcoming'
// result per ogni partita è dal punto di vista NEUTRO
const MATCHES = [
  /* ── GIORNATA 1 ── */
  { round:1, date:'2026-04-11', home:10,  away:5,  homeGoals:0, awayGoals:1, status:'done' },
  { round:1, date:'2026-04-11', home:1,  away:4,  homeGoals:3, awayGoals:1, status:'done' },
  { round:1, date:'2026-04-12', home:6,  away:11,  homeGoals:3, awayGoals:2, status:'done' },
  { round:1, date:'2026-04-12', home:9,  away:2, homeGoals:2, awayGoals:5, status:'done' },
  
  /* ── GIORNATA 2 ── */
  { round:2, date:'2026-04-18', home:5,  away:1,  homeGoals:0, awayGoals:1, status:'done' },
  { round:2, date:'2026-04-19', home:3,  away:6,  homeGoals:4, awayGoals:0, status:'done' },
  { round:2, date:'2026-04-19', home:2,  away:7,  homeGoals:1, awayGoals:1, status:'done' },
  { round:2, date:'2026-04-19', home:11, away:4,  homeGoals:0, awayGoals:4, status:'done' },
  { round:2, date:'2026-04-19', home:8, away:9,  homeGoals:1, awayGoals:1, status:'done' },


  /* ── GIORNATA 3 ── */
  { round:3, date:'2026-04-25', home:7,  away:3,  homeGoals:1, awayGoals:1, status:'done' },
  { round:3, date:'2026-04-25', home:12,  away:9,  homeGoals:2, awayGoals:3, status:'done' },
  { round:3, date:'2026-04-25', home:10,  away:4, homeGoals:0, awayGoals:1, status:'done' },
  

  /* ── GIORNATA 4 ── */
  { round:4, date:'2026-05-02', home:8,  away:3,  homeGoals:1, awayGoals:6, status:'done' },
  { round:4, date:'2026-05-02', home:2,  away:5,  homeGoals:2, awayGoals:1, status:'done' },
  { round:4, date:'2026-05-02', home:12,  away:10,  homeGoals:5, awayGoals:0, status:'done' },
  { round:4, date:'2026-05-03', home:12, away:7,  homeGoals:0, awayGoals:3, status:'done' },
  { round:4, date:'2026-05-03', home:6, away:1,  homeGoals:1, awayGoals:1, status:'done' },
  { round:4, date:'2026-05-04', home:12, away:8,  homeGoals:1, awayGoals:3, status:'done' },
  { round:4, date:'2026-05-04', home:9, away:11,  homeGoals:0, awayGoals:1, status:'done' },

  /* ── GIORNATA 5 ── 
  { round:5, date:'2025-03-08', home:1,  away:11, homeGoals:3, awayGoals:0, status:'done' },
  { round:5, date:'2025-03-08', home:2,  away:6,  homeGoals:2, awayGoals:1, status:'done' },
  { round:5, date:'2025-03-08', home:3,  away:9,  homeGoals:1, awayGoals:1, status:'done' },
  { round:5, date:'2025-03-08', home:5,  away:10, homeGoals:2, awayGoals:0, status:'done' },
  { round:5, date:'2025-03-08', home:8,  away:7,  homeGoals:3, awayGoals:1, status:'done' },
  { round:5, date:'2025-03-08', home:12, away:4,  homeGoals:2, awayGoals:1, status:'done' },
*/

  /* ── GIORNATA 6 ── 
  { round:6, date:'2025-03-22', home:1,  away:3,  homeGoals:2, awayGoals:1, status:'done' },
  { round:6, date:'2025-03-22', home:4,  away:9,  homeGoals:3, awayGoals:0, status:'done' },
  { round:6, date:'2025-03-22', home:6,  away:12, homeGoals:1, awayGoals:2, status:'done' },
  { round:6, date:'2025-03-22', home:7,  away:5,  homeGoals:0, awayGoals:3, status:'done' },
  { round:6, date:'2025-03-22', home:10, away:2,  homeGoals:1, awayGoals:3, status:'done' },
  { round:6, date:'2025-03-22', home:11, away:8,  homeGoals:0, awayGoals:2, status:'done' },
*/

  /* ── GIORNATA 7 ── 
  { round:7, date:'2025-04-05', home:2,  away:12, homeGoals:3, awayGoals:1, status:'done' },
  { round:7, date:'2025-04-05', home:3,  away:4,  homeGoals:2, awayGoals:0, status:'done' },
  { round:7, date:'2025-04-05', home:5,  away:1,  homeGoals:1, awayGoals:2, status:'done' },
  { round:7, date:'2025-04-05', home:8,  away:6,  homeGoals:2, awayGoals:1, status:'done' },
  { round:7, date:'2025-04-05', home:9,  away:10, homeGoals:0, awayGoals:1, status:'done' },
  { round:7, date:'2025-04-05', home:11, away:7,  homeGoals:1, awayGoals:1, status:'done' },
*/


  /* ── GIORNATA 8 ── 
  { round:8, date:'2025-04-12', home:1,  away:6,  homeGoals:3, awayGoals:0, status:'done' },
  { round:8, date:'2025-04-12', home:4,  away:5,  homeGoals:1, awayGoals:2, status:'done' },
  { round:8, date:'2025-04-12', home:7,  away:12, homeGoals:1, awayGoals:2, status:'done' },
  { round:8, date:'2025-04-12', home:8,  away:3,  homeGoals:0, awayGoals:2, status:'done' },
  { round:8, date:'2025-04-12', home:10, away:11, homeGoals:2, awayGoals:0, status:'done' },
  { round:8, date:'2025-04-12', home:2,  away:9,  homeGoals:1, awayGoals:0, status:'done' },
*/


  /* ── GIORNATA 9 — IN CORSO ── 
  { round:9, date:'2025-05-10', home:3,  away:1,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:9, date:'2025-05-10', home:5,  away:2,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:9, date:'2025-05-10', home:6,  away:4,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:9, date:'2025-05-10', home:9,  away:8,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:9, date:'2025-05-10', home:11, away:12, homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:9, date:'2025-05-10', home:7,  away:10, homeGoals:null, awayGoals:null, status:'upcoming' },
*/


  /* ── GIORNATA 10 ── 
  { round:10, date:'2025-05-17', home:1,  away:9,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:10, date:'2025-05-17', home:2,  away:7,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:10, date:'2025-05-17', home:4,  away:11, homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:10, date:'2025-05-17', home:5,  away:6,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:10, date:'2025-05-17', home:8,  away:12, homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:10, date:'2025-05-17', home:3,  away:10, homeGoals:null, awayGoals:null, status:'upcoming' },
*/


  /* ── GIORNATA 11 — ULTIMA ── 
  { round:11, date:'2025-05-24', home:6,  away:1,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:11, date:'2025-05-24', home:7,  away:4,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:11, date:'2025-05-24', home:9,  away:2,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:11, date:'2025-05-24', home:10, away:5,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:11, date:'2025-05-24', home:11, away:3,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:11, date:'2025-05-24', home:12, away:8,  homeGoals:null, awayGoals:null, status:'upcoming' },
  */
];

/* ─────────── HELPERS ─────────── */
const teamById = id => TEAMS.find(t => t.id === id);

function fmtDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('it-IT', { day:'2-digit', month:'short', year:'numeric' });
}

function calcStandings() {
  const stats = {};
  TEAMS.forEach(t => {
    stats[t.id] = { id:t.id, name:t.name, G:0, V:0, P:0, S:0, GF:0, GS:0, pts:0, form:[] };
  });

  MATCHES.filter(m => m.status === 'done').forEach(m => {
    const h = stats[m.home], a = stats[m.away];
    h.G++; a.G++;
    h.GF += m.homeGoals; h.GS += m.awayGoals;
    a.GF += m.awayGoals; a.GS += m.homeGoals;
    if (m.homeGoals > m.awayGoals) {
      h.V++; h.pts+=3; h.form.push('W');
      a.S++;            a.form.push('L');
    } else if (m.homeGoals < m.awayGoals) {
      a.V++; a.pts+=3; a.form.push('W');
      h.S++;            h.form.push('L');
    } else {
      h.P++; h.pts+=1; h.form.push('D');
      a.P++; a.pts+=1; a.form.push('D');
    }
  });

  return Object.values(stats).sort((a,b) =>
    b.pts - a.pts || (b.GF-b.GS) - (a.GF-a.GS) || b.GF - a.GF
  );
}

function formDots(form) {
  return form.slice(-5).map(r => `<span class="form-dot ${r}" title="${r}"></span>`).join('');
}

/* ─────────── CLASSIFICA ─────────── */
function renderRanking() {
  const standings = calcStandings();
  const tbody = document.getElementById('rankingBody');
  tbody.innerHTML = '';

  standings.forEach((s, i) => {
    const pos = i + 1;
    let numClass = 'rank-num';
    if (pos === 1) numClass += ' gold';
    else if (pos === 2) numClass += ' silver';
    else if (pos === 3) numClass += ' bronze';

    let rowClass = '';
    if (pos <= 8) rowClass = 'zone-playoff';
    if (pos >= 9) rowClass = 'zone-retro';

    const dr = s.GF - s.GS;
    tbody.innerHTML += `
      <tr class="${rowClass}">
        <td><div class="${numClass}">${pos}</div></td>
        <td><span class="team-name">${s.name}</span></td>
        <td>${s.G}</td>
        <td>${s.V}</td>
        <td>${s.P}</td>
        <td>${s.S}</td>
        <td>${s.GF}</td>
        <td>${s.GS}</td>
        <td style="color:${dr>0?'var(--tfc-green)':dr<0?'var(--tfc-accent)':'#aaa'}">${dr>0?'+':''}${dr}</td>
        <td><span class="pts-badge">${s.pts}</span></td>
        <td>${formDots(s.form)}</td>
      </tr>`;
  });
}

/* ─────────── CALENDARIO ─────────── 
function renderCalendar() {
  const upcoming = MATCHES.filter(m => m.status === 'upcoming');
  const rounds = [...new Set(upcoming.map(m => m.round))].sort((a,b)=>a-b);
  const grid = document.getElementById('calendarGrid');
  grid.innerHTML = '';

  rounds.forEach(round => {
    const matches = upcoming.filter(m => m.round === round);
    const col = document.createElement('div');
    col.className = 'col-lg-4 col-md-6';
    col.innerHTML = `
      <div class="tfc-card h-100">
        <div class="tfc-card-header">
          <i class="bi bi-calendar-event"></i>
          <h5>GIORNATA ${round}</h5>
          <span class="ms-auto match-date-badge">${fmtDate(matches[0].date)}</span>
        </div>
        <div>
          ${matches.map(m => `
            <div class="match-item">
              <div class="match-team home">${teamById(m.home).name}</div>
              <div class="match-score upcoming">vs</div>
              <div class="match-team away">${teamById(m.away).name}</div>
            </div>`).join('')}
        </div>
      </div>`;
    grid.appendChild(col);
  });

  if (rounds.length === 0) {
    grid.innerHTML = `<div class="col"><p class="text-muted text-center py-4"><i class="bi bi-check-all me-2"></i>Tutte le partite sono state disputate!</p></div>`;
  }
}
 */
/* ─────────── RISULTATI ─────────── */
function renderResults() {
  const done = MATCHES.filter(m => m.status === 'done');
  const rounds = [...new Set(done.map(m => m.round))].sort((a,b)=>b-a);

  // Build tabs
  const tabsEl = document.getElementById('resultTabs');
  // Clear and re-add
  tabsEl.innerHTML = `<li class="nav-item"><button class="nav-link active" data-round="all">Tutti</button></li>`;
  rounds.forEach(r => {
    tabsEl.innerHTML += `<li class="nav-item"><button class="nav-link" data-round="${r}">G${r}</button></li>`;
  });

  tabsEl.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', function() {
      tabsEl.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
      this.classList.add('active');
      displayResults(this.dataset.round === 'all' ? null : +this.dataset.round);
    });
  });

  displayResults(null);
}

function displayResults(filterRound) {
  const done = MATCHES.filter(m => m.status === 'done');
  const rounds = [...new Set(done.map(m => m.round))].sort((a,b)=>b-a);
  const container = document.getElementById('resultsContainer');
  container.innerHTML = '';

  const toShow = filterRound ? [filterRound] : rounds;

  toShow.forEach(round => {
    const matches = done.filter(m => m.round === round);
    container.innerHTML += `<div class="giornata-label">Giornata ${round} · ${fmtDate(matches[0].date)}</div>`;
    matches.forEach(m => {
      const homeWin = m.homeGoals > m.awayGoals;
      const awayWin = m.awayGoals > m.homeGoals;
      const draw    = m.homeGoals === m.awayGoals;

      container.innerHTML += `
        <div class="match-item">
          <div class="match-team home" style="color:${homeWin?'#fff':'#aaa'}">${teamById(m.home).name}</div>
          <div class="text-center" style="min-width:80px">
            <div class="match-score">${m.homeGoals} - ${m.awayGoals}</div>
            <div class="mt-1">
              ${homeWin?'<span class="result-pill W">V</span><span class="result-pill L ms-1">S</span>':''}
              ${awayWin?'<span class="result-pill L">S</span><span class="result-pill W ms-1">V</span>':''}
              ${draw?'<span class="result-pill D">P</span><span class="result-pill D ms-1">P</span>':''}
            </div>
          </div>
          <div class="match-team away" style="color:${awayWin?'#fff':'#aaa'}">${teamById(m.away).name}</div>
        </div>`;
    });
  });

  if (container.innerHTML === '') {
    container.innerHTML = `<p class="text-muted text-center py-4">Nessun risultato disponibile.</p>`;
  }
}

/* ─────────── NAV ACTIVE LINK ─────────── */
function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('#mainNav .nav-link');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`#mainNav a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));

  // Smooth scroll
  links.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior:'smooth' });
    });
  });
}

/* ─────────── INIT ─────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderRanking();
  //renderCalendar();
  renderResults();
  initNavHighlight();
});