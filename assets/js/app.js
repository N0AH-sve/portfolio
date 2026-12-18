/* Portfolio de Noah Savoye : langue → parcours → page.
   L'état vit dans l'adresse (?l=fr&p=freelance) pour pouvoir partager un lien direct. */
(function () {
  'use strict';

  const app = document.getElementById('app');
  const PATHS = ['freelance', 'jobs'];
  const state = { lang: 'fr', path: 'lang', ctx: 'all', tech: null, copied: null, copyState: 'copied' };
  let copyTimer = null;

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const li = () => (state.lang === 'en' ? 1 : 0);
  const t = (k) => T[k][li()];
  const tl = (v) => esc(L(v, li()));

  /* ---------- Adresse et navigation ---------- */
  function readUrl() {
    const q = new URLSearchParams(location.search);
    const l = q.get('l'), p = q.get('p');
    if (l === 'fr' || l === 'en') {
      state.lang = l;
      state.path = PATHS.indexOf(p) >= 0 ? p : 'intent';
    } else {
      state.path = 'lang';
    }
  }
  function urlFor() {
    if (state.path === 'lang') return location.pathname;
    const q = new URLSearchParams({ l: state.lang });
    if (PATHS.indexOf(state.path) >= 0) q.set('p', state.path);
    return location.pathname + '?' + q.toString();
  }
  function go(path, opts) {
    opts = opts || {};
    if (opts.lang) state.lang = opts.lang;
    state.path = path;
    if (opts.replace) history.replaceState(null, '', urlFor());
    else history.pushState(null, '', urlFor());
    render();
    if (!opts.keepScroll) window.scrollTo(0, 0);
  }
  window.addEventListener('popstate', () => { readUrl(); render(); });

  /* ---------- Morceaux communs ---------- */
  function cv(main) {
    const key = main ? state.lang : (state.lang === 'fr' ? 'en' : 'fr');
    const c = CVS[key];
    return { url: c.url, dl: c.dl, label: c.label[li()], short: c.short[li()] };
  }
  function header() {
    const isF = state.path === 'freelance';
    const nav = isF
      ? [[t('offerNav'), '#f-offre'], [t('missionsNav'), '#f-missions'], ['C/C++', '#f-cpp'], [t('methodNav'), '#f-methode'], ['Contact', '#f-contact']]
      : [[t('projects'), '#j-catalog'], [t('skillsNav'), '#j-skills'], [t('pathNav'), '#j-parcours'], ['Contact', '#j-contact']];
    const c = cv(true);
    return `<header class="topbar"><div class="topbar-in">
<button type="button" class="brand" data-act="to-intent">Noah Savoye</button>
<nav class="nav" aria-label="Sections">${nav.map((n) => `<a href="${n[1]}">${esc(n[0])}</a>`).join('')}<a href="${GH}">GitHub ↗</a></nav>
<div class="tools">
<button type="button" class="textbtn" data-act="switch">${esc(t('switchLabel'))}</button>
<div class="seg" role="group" aria-label="Langue / Language">
<button type="button" data-act="set-fr" aria-pressed="${state.lang === 'fr'}">FR</button>
<button type="button" data-act="set-en" aria-pressed="${state.lang === 'en'}">EN</button>
</div>
<a class="pill small" href="${c.url}" download="${c.dl}">${esc(c.short)}</a>
</div></div></header>`;
  }
  function footer() {
    return `<footer class="footer"><div class="footer-in"><span>© 2026 Noah Savoye · ${esc(t('where'))}</span><button type="button" class="textbtn" data-act="to-lang">${esc(t('langLabel'))}</button></div></footer>`;
  }
  function interlude(key, pad) {
    return `<section class="section night"${pad ? ` style="${pad}"` : ''}><p class="interlude sweep">${esc(t(key))}</p></section>`;
  }
  function copyBlock() {
    const items = [['mail', t('mailKind'), 'noahsavoye.pro@gmail.com'], ['tel', t('telKind'), '+33 7 82 62 03 92']];
    return `<div class="copies">${items.map((it) => {
      const on = state.copied === it[0];
      const label = on ? (state.copyState === 'copied' ? t('copied') : t('selected')) : t('copy');
      return `<div class="copy"><span class="txt"><span class="kind">${esc(it[1])}</span><span class="val">${esc(it[2])}</span></span><button type="button" class="pill${on && state.copyState === 'copied' ? ' ok' : ''}" data-act="copy:${it[0]}" data-value="${esc(it[2])}" aria-label="${esc(t('copy') + ' : ' + it[2])}">${esc(label)}</button></div>`;
    }).join('')}</div>`;
  }

  /* ---------- Écran 1 : langue ---------- */
  function langScreen() {
    return `<main class="choice-screen">
<div class="choice-head rise"><div class="name">Noah Savoye</div>
<h1 class="h-xl">Choisissez votre langue.<br><span class="soft">Choose your language.</span></h1></div>
<div class="tiles two rise late">
<button type="button" class="tile lang" data-act="lang-fr"><span class="code">FR</span><span class="word">Français</span></button>
<button type="button" class="tile lang" data-act="lang-en"><span class="code">EN</span><span class="word">English</span></button>
</div></main>`;
  }

  /* ---------- Écran 2 : parcours ---------- */
  function intentScreen() {
    return `<main class="choice-screen">
<div class="choice-head rise">
<button type="button" class="textbtn" data-act="to-lang">‹ ${esc(t('langLabel'))}</button>
<h1 class="h-xl">${esc(t('intentQ'))}</h1>
<p class="sub">${esc(t('intentSub'))}</p></div>
<div class="tiles paths rise late">
<button type="button" class="tile" data-act="to-freelance"><span class="t">${esc(t('fTitle'))}</span><span class="d">${esc(t('fDesc'))}</span></button>
<button type="button" class="tile" data-act="to-jobs"><span class="t">${esc(t('jTitle'))}</span><span class="d">${esc(t('jDesc'))}</span></button>
</div></main>`;
  }

  /* ---------- Page Freelance ---------- */
  const TINTS = ['#FBF1E9', '#EAF3FF', '#F3EEFB', '#EAF7EE'];
  const ACC = ['#BF4800', '#0066CC', '#8944AB', '#248A3D'];
  function missionHtml(m, i) {
    const tags = m.tags.map((g) => L(g, li())).join(' · ');
    const title = m.featured
      ? `<h3 class="big"><span class="grad">${esc(m.client)}</span></h3>`
      : `<h3>${tl(m.client)}</h3>`;
    const metric = m.mv ? `<div class="metric zoom"><b class="grad">${esc(m.mv)}</b><span>${tl(m.ml)}</span></div>` : '';
    let link = '';
    if (m.featured) link = `<a class="pill" href="${m.url}" style="align-self:flex-start;margin-top:4px">${tl(m.urlLabel)}</a>`;
    else if (m.url) link = `<a class="more" href="${m.url}" style="font-weight:500">${esc(m.urlLabel ? L(m.urlLabel, li()) : t('repo'))} ›</a>`;
    else link = `<span class="note">${esc(t('privateCode'))}</span>`;
    return `<article class="mission lift reveal" style="background:${TINTS[i % 4]}">
<div class="head"><div class="period">${tl(m.period)}</div>${title}<div class="role" style="color:${ACC[i % 4]}">${tl(m.role)}</div>${metric}</div>
<div class="col"><p class="context">${tl(m.context)}</p><ul>${m.points.map((p) => `<li>${tl(p)}</li>`).join('')}</ul><p class="note">${esc(tags)}</p>${link}</div>
</article>`;
  }
  function freelancePage() {
    const c = cv(true), c2 = cv(false);
    const cpp = ['zappy', 'plazza', 'teams', 'raytracer', 'panoramix'].map((id) => PROJECTS.find((p) => p.id === id));
    return header() + `<main>
<section class="section heroout"><div class="wrap narrow stack center rise">
<div class="kicker">${esc(t('fKicker'))}</div>
<h1 class="display">${esc(t('fH1a'))} <span class="grad">${esc(t('fH1b'))}</span></h1>
<p class="lead">${esc(t('fLead'))}</p>
<div class="row" style="margin-top:14px"><a class="pill" href="#f-contact">${esc(t('fCta'))}</a><a class="more" href="${c.url}" download="${c.dl}">${esc(c.label)} ›</a></div>
<p class="note">${esc(t('where'))} · ${esc(t('fidioLabel'))} <a href="https://fidio.fr">fidio.fr</a></p>
</div></section>
${interlude('fInter1', 'padding-block:150px')}
<section id="f-offre" class="section alt"><div class="wrap">
<div class="section-head"><h2 class="h-section reveal">${esc(t('fOfferTitle'))}</h2></div>
<div class="grid g4">${SERVICES.map((s) => `<div class="card reveal"><h3>${tl(s.title)}</h3><p>${tl(s.desc)}</p><p class="proof">${tl(s.proof)}</p></div>`).join('')}</div>
</div></section>
<section id="f-missions" class="section"><div class="wrap">
<div class="section-head"><h2 class="h-section reveal">${esc(t('fMissionsTitle'))}</h2><p class="sub">${esc(t('fMissionsLead'))}</p></div>
<div class="missions">${MISSIONS.map(missionHtml).join('')}</div>
</div></section>
<section id="f-cpp" class="section alt"><div class="wrap">
<div class="section-head"><h2 class="h-section reveal">${esc(t('cppTitle'))}</h2><p class="sub">${esc(t('cppLead'))}</p></div>
<div class="grid cpp">${cpp.map((p) => `<article class="card cppcard lift reveal"><div class="tags">${esc(p.tags.map((g) => L(g, li())).join(' · '))}</div><h3>${tl(p.title)}</h3><p>${tl(p.desc)}</p><a href="${p.url}">${esc(t('repo'))} ›</a></article>`).join('')}</div>
</div></section>
${interlude('fInter2')}
<section id="f-methode" class="section alt"><div class="wrap">
<div class="section-head"><h2 class="h-section reveal">${esc(t('fMethodTitle'))}</h2></div>
<ol class="grid g3 steps">${METHOD.map((s, i) => `<li class="card reveal"><div class="num" style="color:${['#0066CC', '#8944AB', '#BF4800'][i]}">${esc(t('step'))} ${i + 1}</div><h3>${tl(s.title)}</h3><p>${tl(s.desc)}</p></li>`).join('')}</ol>
</div></section>
<section id="f-contact" class="section" style="padding-block:112px 120px"><div class="wrap slim stack center">
<h2 class="h-contact reveal">${esc(t('fContactTitle'))}</h2>
<p class="sub">${esc(t('fContactLead'))}</p>
${copyBlock()}
<div class="row" style="margin-top:12px"><a class="more" href="https://www.linkedin.com/in/noahsavoye">LinkedIn ›</a><a class="more" href="${GH}">GitHub ›</a><a class="more" href="${c.url}" download="${c.dl}">${esc(c.label)} ›</a><a class="more" href="${c2.url}" download="${c2.dl}">${esc(c2.label)} ›</a></div>
</div></section>
</main>` + footer();
  }

  /* ---------- Page Stage / emploi ---------- */
  const tagsOf = (p) => p.tags.map((g) => L(g, li()));
  function catalogBody() {
    const freq = {};
    PROJECTS.forEach((p) => tagsOf(p).forEach((g) => { freq[g] = (freq[g] || 0) + 1; }));
    const techs = Object.keys(freq).sort((a, b) => freq[b] - freq[a] || a.localeCompare(b)).slice(0, 14);
    if (state.tech && techs.indexOf(state.tech) < 0) state.tech = null;
    const list = PROJECTS.filter((p) => (state.ctx === 'all' || p.ctx === state.ctx) && (!state.tech || tagsOf(p).indexOf(state.tech) >= 0));
    const ctxBtns = ['all', 'pro', 'school', 'perso', 'asso'].map((k) => {
      const n = k === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.ctx === k).length;
      return `<button type="button" class="chip" data-act="ctx:${k}" aria-pressed="${state.ctx === k}">${esc(k === 'all' ? t('all') : CTX[k].l[li()])} <span class="n">${n}</span></button>`;
    }).join('');
    const techBtns = techs.map((g) => `<button type="button" class="chip tech" data-act="tech:${esc(g)}" aria-pressed="${state.tech === g}">${esc(g)}</button>`).join('');
    const cards = list.map((p) => {
      const metric = p.mv ? `<div class="num"><b class="grad">${esc(p.mv)}</b><span>${tl(p.ml)}</span></div>` : '';
      const links = [];
      if (p.url) links.push(`<a href="${p.url}">${esc(p.urlLabel || t('repo'))} ›</a>`);
      if (p.url2) links.push(`<a href="${p.url2}">${esc(t('site'))} ›</a>`);
      if (!p.url && p.ctx === 'pro') links.push(`<span class="private">${esc(t('privateCode'))}</span>`);
      return `<article class="card project lift reveal">
<div class="meta"><span style="color:${CTX[p.ctx].c}">${esc(CTX[p.ctx].l[li()])}</span><span>${esc(p.year)}</span></div>
<h3>${tl(p.title)}</h3><div class="org">${tl(p.org)}</div>
<p class="desc">${tl(p.desc)}</p>${metric}
<p class="tags">${esc(tagsOf(p).join(' · '))}</p>
${links.length ? `<div class="links">${links.join('')}</div>` : ''}
</article>`;
    }).join('');
    return `<p class="sub" style="text-align:center;margin-bottom:28px;font-size:17px">${list.length} ${esc(t('shown'))} · <a href="${GH}?tab=repositories">${esc(t('allRepos'))} ›</a></p>
<div class="filters" role="group" aria-label="${esc(t('ctxLabel'))}">${ctxBtns}</div>
<div class="filters tech" role="group" aria-label="${esc(t('techLabel'))}">${techBtns}</div>
${cards ? `<div class="grid cards">${cards}</div>` : `<p class="empty">—</p>`}`;
  }
  function jobsPage() {
    const c = cv(true), c2 = cv(false);
    return header() + `<main>
<section class="section heroout"><div class="wrap narrow stack center rise">
<div class="kicker green"><span class="dot" aria-hidden="true"></span>${esc(t('jKicker'))}</div>
<h1 class="display">${esc(t('jH1a'))} <span class="grad">${esc(t('jH1b'))}</span></h1>
<p class="lead">${esc(t('jLead'))}</p>
<div class="row" style="margin-top:14px"><a class="pill" href="${c.url}" download="${c.dl}">${esc(c.label)}</a><a class="more" href="#j-catalog">${esc(t('seeProjects'))} ›</a></div>
<p class="note">${esc(t('jAlso'))}</p>
</div></section>
${interlude('jInter1')}
<section id="j-catalog" class="section alt"><div class="wrap">
<div class="section-head" style="margin-bottom:10px"><h2 class="h-section reveal">${esc(t('catTitle'))}</h2></div>
<div id="catalog-body">${catalogBody()}</div>
</div></section>
${interlude('jInter2')}
<section id="j-skills" class="section"><div class="wrap narrow">
<div class="section-head"><h2 class="h-section reveal">${esc(t('skillsTitle'))}</h2></div>
<div class="skills">${SKILLS.map((s) => `<div class="skill reveal"><div class="k">${tl(s.k)}</div><div class="v">${tl(s.v)}</div></div>`).join('')}</div>
</div></section>
<section id="j-parcours" class="section alt"><div class="wrap narrow">
<div class="section-head"><h2 class="h-section reveal">${esc(t('pathTitle'))}</h2></div>
<ol class="timeline reveal">${TIMELINE.map((e) => `<li><div class="when">${tl(e.when)}</div><div class="what"><div class="org">${tl(e.org)}</div><div class="role">${tl(e.role)}</div><div class="desc">${tl(e.desc)}</div></div></li>`).join('')}</ol>
</div></section>
<section id="j-contact" class="section" style="padding-block:112px 120px"><div class="wrap slim stack center">
<h2 class="h-contact reveal">${esc(t('jContactTitle'))}</h2>
<p class="sub">${esc(t('jContactLead'))}</p>
${copyBlock()}
<div class="row" style="margin-top:12px"><a class="pill" href="${c.url}" download="${c.dl}">${esc(c.label)}</a><a class="more" href="${c2.url}" download="${c2.dl}">${esc(c2.label)} ›</a><a class="more" href="https://www.linkedin.com/in/noahsavoye">LinkedIn ›</a><a class="more" href="${GH}">GitHub ›</a></div>
</div></section>
</main>` + footer();
  }

  /* ---------- Rendu ---------- */
  const TITLES = {
    lang: ['Noah Savoye', 'Noah Savoye'],
    intent: ['Noah Savoye', 'Noah Savoye'],
    freelance: ['Noah Savoye — Freelance IA, web, C et C++', 'Noah Savoye — Freelance AI, web, C and C++'],
    jobs: ['Noah Savoye — Stage en IA générative', 'Noah Savoye — Generative AI internship']
  };
  function render() {
    document.documentElement.lang = state.path === 'lang' ? 'fr' : state.lang;
    document.title = TITLES[state.path][li()];
    const html = state.path === 'lang' ? langScreen()
      : state.path === 'intent' ? intentScreen()
      : state.path === 'freelance' ? freelancePage() : jobsPage();
    app.innerHTML = html;
  }
  function renderCatalog() {
    const box = document.getElementById('catalog-body');
    if (box) box.innerHTML = catalogBody(); else render();
  }

  /* ---------- Copie de l'e-mail et du téléphone ---------- */
  function copyValue(key, value, btn) {
    const done = (how) => {
      state.copied = key; state.copyState = how;
      refreshCopies();
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => { state.copied = null; refreshCopies(); }, 2200);
    };
    const fallback = () => {
      try {
        const span = btn.parentNode.querySelector('.val');
        const range = document.createRange();
        range.selectNodeContents(span);
        const sel = window.getSelection();
        sel.removeAllRanges(); sel.addRange(range);
        done(document.execCommand && document.execCommand('copy') ? 'copied' : 'selected');
      } catch (e) { done('selected'); }
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(value).then(() => done('copied'), fallback);
      else fallback();
    } catch (e) { fallback(); }
  }
  function refreshCopies() {
    document.querySelectorAll('.copies').forEach((el) => { el.outerHTML = copyBlock(); });
  }

  /* ---------- Actions ---------- */
  app.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-act]');
    if (!el) return;
    const act = el.getAttribute('data-act');
    if (act === 'lang-fr' || act === 'lang-en') return go('intent', { lang: act.slice(5) });
    if (act === 'to-lang') return go('lang');
    if (act === 'to-intent') return go('intent');
    if (act === 'to-freelance') return go('freelance');
    if (act === 'to-jobs') return go('jobs');
    if (act === 'switch') return go(state.path === 'freelance' ? 'jobs' : 'freelance');
    if (act === 'set-fr' || act === 'set-en') { const y = window.scrollY; state.lang = act.slice(4); history.replaceState(null, '', urlFor()); render(); window.scrollTo(0, y); return; }
    if (act.indexOf('ctx:') === 0) { state.ctx = act.slice(4); return renderCatalog(); }
    if (act.indexOf('tech:') === 0) { const g = act.slice(5); state.tech = state.tech === g ? null : g; return renderCatalog(); }
    if (act.indexOf('copy:') === 0) return copyValue(act.slice(5), el.getAttribute('data-value'), el);
  });

  readUrl();
  render();
})();
