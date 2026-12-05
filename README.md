<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Проекты — miracle9221</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🚀</text></svg>">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>
  :root{
    --bg:#06060b;
    --surface:rgba(255,255,255,.035);
    --border:rgba(255,255,255,.09);
    --border-hover:rgba(168,143,255,.45);
    --text:#f2f1fa;
    --muted:#8f8fa8;
    --violet:#8b5cf6;
    --cyan:#22d3ee;
    --pink:#f472b6;
  }

  *{box-sizing:border-box;margin:0;padding:0;}

  html{scroll-behavior:smooth;}

  body{
    min-height:100vh;
    background:var(--bg);
    color:var(--text);
    font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
    -webkit-font-smoothing:antialiased;
    padding:64px 24px 100px;
    overflow-x:hidden;
    position:relative;
  }

  /* ---------- Фоновые светящиеся орбы ---------- */
  .orb{
    position:fixed;
    border-radius:50%;
    filter:blur(120px);
    pointer-events:none;
    z-index:0;
    opacity:.55;
    animation:float 22s ease-in-out infinite;
  }
  .orb-1{
    width:560px;height:560px;
    background:radial-gradient(circle,rgba(139,92,246,.75),transparent 70%);
    top:-220px;left:-160px;
  }
  .orb-2{
    width:520px;height:520px;
    background:radial-gradient(circle,rgba(34,211,238,.55),transparent 70%);
    top:-140px;right:-200px;
    animation-delay:-7s;
  }
  .orb-3{
    width:600px;height:600px;
    background:radial-gradient(circle,rgba(244,114,182,.35),transparent 70%);
    bottom:-320px;left:35%;
    animation-delay:-14s;
  }

  @keyframes float{
    0%,100%{transform:translate(0,0) scale(1);}
    33%{transform:translate(50px,-40px) scale(1.08);}
    66%{transform:translate(-40px,30px) scale(.94);}
  }

  /* ---------- Сетка-подложка ---------- */
  body::before{
    content:'';
    position:fixed;inset:0;
    background-image:
      linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),
      linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px);
    background-size:64px 64px;
    mask-image:radial-gradient(ellipse 90% 70% at 50% 0%,#000 30%,transparent 100%);
    -webkit-mask-image:radial-gradient(ellipse 90% 70% at 50% 0%,#000 30%,transparent 100%);
    pointer-events:none;
    z-index:0;
  }

  .wrap{max-width:1120px;margin:0 auto;position:relative;z-index:1;}

  /* ============ ШАПКА ============ */
  header{
    display:flex;
    flex-wrap:wrap;
    align-items:center;
    justify-content:space-between;
    gap:28px;
    margin-bottom:20px;
  }

  .brand{display:flex;align-items:center;gap:18px;}

  .logo{
    width:60px;height:60px;
    display:grid;place-items:center;
    border-radius:20px;
    font-family:'Space Grotesk',sans-serif;
    font-size:26px;font-weight:700;
    color:#fff;
    background:linear-gradient(135deg,#8b5cf6 0%,#6366f1 45%,#22d3ee 100%);
    box-shadow:
      0 0 0 1px rgba(255,255,255,.12) inset,
      0 12px 32px -6px rgba(139,92,246,.6),
      0 0 60px -10px rgba(34,211,238,.5);
    position:relative;
    flex-shrink:0;
  }
  .logo::after{
    content:'';
    position:absolute;inset:0;
    border-radius:inherit;
    background:linear-gradient(135deg,transparent 40%,rgba(255,255,255,.28));
    mix-blend-mode:overlay;
  }

  h1{
    font-family:'Space Grotesk',sans-serif;
    font-size:clamp(26px,4vw,34px);
    font-weight:700;
    letter-spacing:-.03em;
    display:flex;align-items:center;gap:12px;
    line-height:1.15;
  }

  .count{
    font-family:'Inter',sans-serif;
    font-size:12px;font-weight:600;
    letter-spacing:.04em;
    color:#c4b5fd;
    background:rgba(139,92,246,.14);
    border:1px solid rgba(139,92,246,.35);
    padding:3px 11px;
    border-radius:999px;
    line-height:1.6;
    box-shadow:0 0 20px -4px rgba(139,92,246,.5);
  }

  .subtitle{
    color:var(--muted);
    font-size:14.5px;
    margin-top:6px;
    letter-spacing:.01em;
  }

  /* ---------- Поиск ---------- */
  .search{
    position:relative;
    flex:1 1 280px;
    max-width:340px;
  }

  .search svg{
    position:absolute;left:16px;top:50%;transform:translateY(-50%);
    width:18px;height:18px;
    stroke:var(--muted);fill:none;stroke-width:2;
    pointer-events:none;
    transition:stroke .25s;
  }

  .search input{
    width:100%;
    padding:14px 18px 14px 46px;
    border-radius:14px;
    border:1px solid var(--border);
    background:rgba(255,255,255,.04);
    color:var(--text);
    font-size:14px;
    font-family:inherit;
    outline:none;
    transition:border-color .25s, background .25s, box-shadow .25s;
    backdrop-filter:blur(12px);
  }

  .search input::placeholder{color:var(--muted);}

  .search input:focus{
    border-color:rgba(139,92,246,.6);
    background:rgba(255,255,255,.06);
    box-shadow:0 0 0 4px rgba(139,92,246,.12);
  }
  .search:focus-within svg{stroke:#c4b5fd;}

  /* ---------- Разделитель ---------- */
  .divider{
    height:1px;
    background:linear-gradient(90deg,transparent,rgba(255,255,255,.12),transparent);
    margin:36px 0 32px;
  }

  /* ============ СЕТКА КАРТОЧЕК ============ */
  .grid{
    display:grid;
    grid-template-columns:repeat(auto-fill,minmax(320px,1fr));
    gap:24px;
  }

  /* ---------- КАРТОЧКА ---------- */
  .card{
    position:relative;
    display:flex;
    flex-direction:column;
    padding:28px;
    border-radius:22px;
    border:1px solid var(--border);
    background:
      linear-gradient(160deg,rgba(255,255,255,.06) 0%,rgba(255,255,255,.015) 100%);
    backdrop-filter:blur(20px);
    -webkit-backdrop-filter:blur(20px);
    text-decoration:none;
    color:inherit;
    overflow:hidden;
    isolation:isolate;
    opacity:0;
    transform:translateY(20px);
    animation:cardIn .65s cubic-bezier(.22,1,.36,1) forwards;
    transition:
      transform .35s cubic-bezier(.22,1,.36,1),
      border-color .35s ease,
      box-shadow .35s ease;
  }

  @keyframes cardIn{
    to{opacity:1;transform:translateY(0);}
  }

  /* верхняя светящаяся линия */
  .card::after{
    content:'';
    position:absolute;
    top:0;left:20px;right:20px;
    height:1px;
    background:linear-gradient(90deg,transparent,rgba(255,255,255,.3),transparent);
    opacity:.5;
    transition:opacity .35s;
  }

  /* свечение под курсором */
  .card::before{
    content:'';
    position:absolute;inset:0;
    border-radius:inherit;
    background:radial-gradient(
      480px circle at var(--mx,50%) var(--my,0%),
      rgba(139,92,246,.16),
      transparent 65%
    );
    opacity:0;
    transition:opacity .4s ease;
    pointer-events:none;
    z-index:-1;
  }

  .card:hover{
    transform:translateY(-8px);
    border-color:var(--border-hover);
    box-shadow:
      0 24px 48px -20px rgba(0,0,0,.8),
      0 0 40px -12px rgba(139,92,246,.45);
  }
  .card:hover::before{opacity:1;}
  .card:hover::after{opacity:1;}

  .card-top{
    display:flex;
    align-items:flex-start;
    justify-content:space-between;
    margin-bottom:22px;
  }

  .icon{
    width:58px;height:58px;
    display:grid;place-items:center;
    font-size:28px;
    border-radius:17px;
    background:linear-gradient(145deg,rgba(255,255,255,.1),rgba(255,255,255,.03));
    border:1px solid rgba(255,255,255,.1);
    box-shadow:
      0 6px 18px -6px rgba(0,0,0,.6),
      inset 0 1px 0 rgba(255,255,255,.1);
    transition:transform .35s cubic-bezier(.34,1.56,.64,1), box-shadow .35s;
  }
  .card:hover .icon{
    transform:scale(1.08) rotate(-4deg);
    box-shadow:
      0 10px 24px -8px rgba(139,92,246,.6),
      inset 0 1px 0 rgba(255,255,255,.15);
  }

  .arrow{
    display:grid;place-items:center;
    width:34px;height:34px;
    border-radius:10px;
    font-size:16px;
    color:var(--muted);
    background:rgba(255,255,255,.05);
    border:1px solid var(--border);
    transition:
      transform .35s cubic-bezier(.34,1.56,.64,1),
      color .3s, background .3s, border-color .3s;
  }
  .card:hover .arrow{
    transform:translate(4px,-4px);
    color:#0a0a12;
    background:linear-gradient(135deg,#c4b5fd,#67e8f9);
    border-color:transparent;
    box-shadow:0 0 20px -4px rgba(139,92,246,.8);
  }

  .card h2{
    font-family:'Space Grotesk',sans-serif;
    font-size:20px;
    font-weight:600;
    letter-spacing:-.02em;
    margin-bottom:10px;
    transition:color .3s;
  }
  .card:hover h2{
    background:linear-gradient(135deg,#e9d5ff,#a5f3fc);
    -webkit-background-clip:text;
    background-clip:text;
    -webkit-text-fill-color:transparent;
  }

  .card p{
    color:var(--muted);
    font-size:14.5px;
    line-height:1.65;
    flex:1;
    margin-bottom:22px;
  }

  .tags{display:flex;flex-wrap:wrap;gap:8px;}

  .tag{
    font-size:11.5px;
    font-weight:500;
    letter-spacing:.02em;
    color:#c9c9dd;
    background:rgba(255,255,255,.055);
    border:1px solid rgba(255,255,255,.09);
    padding:4px 11px;
    border-radius:999px;
    transition:background .25s, border-color .25s, color .25s;
  }
  .card:hover .tag{
    background:rgba(139,92,246,.14);
    border-color:rgba(139,92,246,.3);
    color:#ddd6fe;
  }

  /* ---------- Пустое состояние ---------- */
  .empty{
    text-align:center;
    padding:90px 24px;
    border:1px dashed rgba(255,255,255,.12);
    border-radius:24px;
    color:var(--muted);
    background:rgba(255,255,255,.015);
  }
  .empty span{font-size:44px;display:block;margin-bottom:16px;opacity:.8;}
  .empty p{font-size:15px;}

  /* ---------- Футер ---------- */
  footer{
    margin-top:80px;
    text-align:center;
    font-size:13px;
    color:var(--muted);
    letter-spacing:.02em;
  }
  footer a{
    color:var(--muted);
    text-decoration:none;
    border-bottom:1px solid transparent;
    transition:.25s;
  }
  footer a:hover{
    color:#c4b5fd;
    border-color:rgba(196,181,253,.4);
  }
  footer .dot{
    display:inline-block;
    margin:0 10px;
    opacity:.4;
  }

  /* ---------- Адаптив ---------- */
  @media (max-width:640px){
    body{padding:40px 18px 70px;}
    header{flex-direction:column;align-items:flex-start;gap:22px;}
    .search{max-width:100%;width:100%;}
    .grid{grid-template-columns:1fr;gap:18px;}
    .orb-1,.orb-2,.orb-3{filter:blur(90px);opacity:.4;}
    h1{font-size:26px;}
    .logo{width:52px;height:52px;border-radius:16px;font-size:22px;}
  }

  @media (prefers-reduced-motion:reduce){
    *{animation:none!important;transition:none!important;}
  }
</style>
</head>
<body>

<!-- Фоновые орбы -->
<div class="orb orb-1"></div>
<div class="orb orb-2"></div>
<div class="orb orb-3"></div>

<div class="wrap">

  <header>
    <div class="brand">
      <div class="logo">M</div>
      <div>
        <h1>Проекты <span class="count" id="count">0</span></h1>
        <div class="subtitle">Коллекция моих работ и экспериментов</div>
      </div>
    </div>

    <div class="search">
      <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
      <input id="search" type="search" placeholder="Поиск проектов…" autocomplete="off">
    </div>
  </header>

  <div class="divider"></div>

  <div class="grid" id="grid"></div>
  <div class="empty" id="empty" hidden>
    <span>🔍</span>
    <p>Ничего не найдено — попробуй другой запрос</p>
  </div>

  <footer>
    <a href="https://miracle9221.github.io" target="_blank" rel="noopener">miracle9221.github.io</a>
    <span class="dot">•</span>
    Сделано с ✦
  </footer>

</div>

<script>
/* ============================================================
   ⬇️  СПИСОК ПРОЕКТОВ — ДОБАВЛЯЙ НОВЫЕ СЮДА
   ------------------------------------------------------------
   Скопируй блок { ... } и вставь перед ]; , затем поменяй
   значения. Порядок в массиве = порядок на странице.
   ============================================================ */

const projects = [
  {
    title: "AI Assistant",
    description: "Мой ИИ-проект: умный помощник, работающий прямо в браузере.",
    url: "https://miracle9221.github.io/ai",
    tags: ["AI", "Web"],
    icon: "🤖"
  },

  {
    title: "Крестики-нолики",
    description: "Большие и разнообразные крестики-нолики.",
    url: "https://miracle9221.github.io/ttgame",
    tags: ["Games", "Web"],
    icon: "😵"
  },

  {
    title: "Лабиринт",
    description: "Игра где вам предстоит проходить разнообразные уровни.",
    url: "https://miracle9221.github.io/waze",
    tags: ["Games", "Web"],
    icon: "👻"
  }



  // Пример второго проекта (раскомментируй и заполни):
  // {
  //   title: "Название проекта",
  //   description: "Короткое описание в одну-две строки.",
  //   url: "https://miracle9221.github.io/название-репозитория",
  //   tags: ["Python", "API"],
  //   icon: "⚡"
  // }
];

/* ============================================================
   Ниже — код отрисовки. Менять его не нужно.
   ============================================================ */

const grid       = document.getElementById('grid');
const emptyState = document.getElementById('empty');
const countEl    = document.getElementById('count');
const searchEl   = document.getElementById('search');

function render(list){
  grid.innerHTML = '';
  countEl.textContent = projects.length;

  if(list.length === 0){
    grid.hidden = true;
    emptyState.hidden = false;
    return;
  }
  grid.hidden = false;
  emptyState.hidden = true;

  list.forEach((p, i) => {
    const card = document.createElement('a');
    card.className = 'card';
    card.href = p.url;
    card.target = '_blank';
    card.rel = 'noopener';
    card.style.animationDelay = (i * 80) + 'ms';

    card.innerHTML = `
      <div class="card-top">
        <div class="icon">${p.icon || '📦'}</div>
        <span class="arrow">↗</span>
      </div>
      <h2>${p.title}</h2>
      <p>${p.description || ''}</p>
      <div class="tags">
        ${(p.tags || []).map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
    `;

    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });

    grid.appendChild(card);
  });
}

searchEl.addEventListener('input', () => {
  const q = searchEl.value.trim().toLowerCase();
  if(!q){ render(projects); return; }

  const filtered = projects.filter(p =>
    p.title.toLowerCase().includes(q) ||
    (p.description || '').toLowerCase().includes(q) ||
    (p.tags || []).some(t => t.toLowerCase().includes(q))
  );
  render(filtered);
});

render(projects);
</script>
</body>
</html>
