(() => {
  'use strict';

  const assets = window.CLONE_ASSETS;
  const config = window.CLONE_CONFIG;
  if (!assets || !config) {
    console.error('Assets ou configuração do clone não foram carregados.');
    return;
  }

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
  const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const casinoUrl = new URL(config.routes.casino, config.platformOrigin).href;

  $$('[data-route]').forEach(link => {
    const route = config.routes[link.dataset.route] || config.routes.home;
    link.href = new URL(route, config.platformOrigin).href;
  });

  const categoryRoutes = ['promotions', 'affiliate', 'cashback', 'shop', 'live', 'live', 'crash'];
  $('#categoryStrip').innerHTML = assets.categories.map((category, index) => `
    <a class="category-item" href="${new URL(config.routes[categoryRoutes[index]], config.platformOrigin).href}">
      <span class="category-art"><img src="${category.image}" alt="" loading="eager"></span>
      <span>${escapeHtml(category.name)}</span>
    </a>`).join('');

  const shortcutNames = ['Promoções', 'Indique e ganhe', 'Cassino', 'Clube VIP'];
  const shortcutRoutes = ['promotions', 'affiliate', 'casino', 'vip'];
  $('#sideShortcuts').innerHTML = shortcutNames.map((name, index) => `
    <a class="side-shortcut" href="${new URL(config.routes[shortcutRoutes[index]], config.platformOrigin).href}">
      <span class="shortcut-art"><img src="${assets.categories[index].image}" alt="" loading="eager"></span>
      <span>${name}</span>
    </a>`).join('');

  $('#recommendedGrid').innerHTML = assets.recommended.map(game => `
    <a class="recommended-card" href="${casinoUrl}" aria-label="Jogar ${escapeHtml(game.name)}">
      <img src="${game.image}" alt="${escapeHtml(game.name)}" loading="eager">
      <span class="card-label">${escapeHtml(game.name)}</span>
    </a>`).join('');

  const demoWins = ['R$ 255.319,84','R$ 17.910,32','R$ 11.874,00','R$ 9.057,39','R$ 3.752,08','R$ 3.481,00','R$ 3.140,00','R$ 1.948,42','R$ 1.440,60','R$ 973,00','R$ 913,00','R$ 437,99'];
  $('#payingRail').innerHTML = assets.games.slice(0, 12).map((game, index) => `
    <a class="rail-card" href="${casinoUrl}" aria-label="Jogar ${escapeHtml(game.name)}" title="Valores estáticos de demonstração">
      <div class="game-image"><img src="${game.image}" alt="${escapeHtml(game.name)}" loading="lazy"></div>
      <div class="rail-info"><span>Ganhos · demo</span><strong>${demoWins[index]}</strong></div>
    </a>`).join('');

  $('#gameGrid').innerHTML = assets.games.map(game => `
    <a class="grid-card" href="${casinoUrl}" data-game-name="${escapeHtml(game.name)}" aria-label="Jogar ${escapeHtml(game.name)}">
      <img src="${game.image}" alt="${escapeHtml(game.name)}" loading="lazy">
      <span class="card-label">${escapeHtml(game.name)}</span>
    </a>`).join('');

  const matches = [
    {league:'Série A', time:'Seg 07/12 · 16:45', home:'ACF Fiorentina', away:'Cagliari Calcio', odds:['1.70','3.95','4.80']},
    {league:'La Liga', time:'Seg 07/12 · 17:00', home:'Sevilha FC', away:'Málaga CF', odds:['1.44','4.50','7.20']},
    {league:'Série A', time:'Seg 07/12 · 14:30', home:'Veneza', away:'US Sassuolo Calcio', odds:['2.24','3.35','3.25']}
  ];
  const sportsUrl = new URL(config.routes.sports, config.platformOrigin).href;
  const initials = name => name.split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase();
  $('#sportsGrid').innerHTML = matches.map(match => `
    <article class="match-card">
      <div class="match-league"><span>${match.league}</span>${icon('ball')}</div>
      <p class="match-time">${match.time}</p>
      <div class="match-team"><span class="team-badge">${initials(match.home)}</span>${match.home}</div>
      <div class="match-team"><span class="team-badge">${initials(match.away)}</span>${match.away}</div>
      <div class="odds">
        <a href="${sportsUrl}" aria-label="Apostar em ${match.home}"><span>1</span><strong>${match.odds[0]}</strong></a>
        <a href="${sportsUrl}" aria-label="Apostar no empate"><span>X</span><strong>${match.odds[1]}</strong></a>
        <a href="${sportsUrl}" aria-label="Apostar em ${match.away}"><span>2</span><strong>${match.odds[2]}</strong></a>
      </div>
    </article>`).join('');

  const latestBets = [
    {game:'Top Gun',provider:'GGL',user:'Tha******',multiplier:'2,05x',win:'+R$ 3,68',stake:'R$ 3,50',time:'agora'},
    {game:'Aviator',provider:'Spribe',user:'ALE******',multiplier:'3,71x',win:'+R$ 27,10',stake:'R$ 10,00',time:'agora'},
    {game:'Top Gun',provider:'GGL',user:'Raf******',multiplier:'9,56x',win:'+R$ 29,96',stake:'R$ 3,50',time:'agora'},
    {game:'Fortune Garuda 1000',provider:'TaDa',user:'Mar******',multiplier:'46,67x',win:'+R$ 41,10',stake:'R$ 0,90',time:'agora',hot:true},
    {game:'Top Gun',provider:'GGL',user:'Luc******',multiplier:'3,46x',win:'+R$ 3,69',stake:'R$ 1,50',time:'agora'}
  ];
  const topBetSets = {
    today: [
      {game:'Aviator',provider:'Spribe',user:'Eld***',multiplier:'102,65x',win:'+R$ 2.541,25',stake:'R$ 25,00',time:'49 min',hot:true},
      {game:'Aviator',provider:'Spribe',user:'Eld**',multiplier:'5,25x',win:'+R$ 531,25',stake:'R$ 125,00',time:'50 min'},
      {game:'Aviator',provider:'Spribe',user:'And***',multiplier:'3,33x',win:'+R$ 291,25',stake:'R$ 125,00',time:'52 min'},
      {game:'Roulette 1',provider:'Pragmatic Play Live',user:'Rob***',multiplier:'1,68x',win:'+R$ 65,00',stake:'R$ 95,00',time:'10 min'},
      {game:'Roulette 1',provider:'Pragmatic Play Live',user:'Car***',multiplier:'1,67x',win:'+R$ 60,00',stake:'R$ 90,00',time:'13 min'}
    ],
    week: [
      {game:'Aviator',provider:'Spribe',user:'Ric***',multiplier:'210,40x',win:'+R$ 5.260,00',stake:'R$ 25,00',time:'2 d',hot:true},
      {game:'Fortune Garuda 1000',provider:'TaDa',user:'Fer***',multiplier:'85,20x',win:'+R$ 1.278,00',stake:'R$ 15,00',time:'2 d',hot:true},
      {game:'Top Gun',provider:'GGL',user:'Jun***',multiplier:'42,10x',win:'+R$ 842,00',stake:'R$ 20,00',time:'3 d',hot:true},
      {game:'Aviator',provider:'Spribe',user:'Leo***',multiplier:'12,50x',win:'+R$ 625,00',stake:'R$ 50,00',time:'3 d'},
      {game:'Roulette 1',provider:'Pragmatic Play Live',user:'Dan***',multiplier:'4,20x',win:'+R$ 420,00',stake:'R$ 100,00',time:'4 d'}
    ]
  };
  const imageForBet = bet => {
    const exact = assets.games.find(game => normalize(game.name) === normalize(bet.game));
    const partial = assets.games.find(game => normalize(game.name).includes(normalize(bet.game)) || normalize(bet.game).includes(normalize(game.name)));
    return (exact || partial || assets.games[0]).image;
  };
  const betRow = (bet, rank) => `
    <div class="bet-row">
      <div class="bet-game">
        ${rank ? `<span class="rank rank-${rank}">${rank}</span>` : ''}
        <img src="${imageForBet(bet)}" alt="" loading="lazy">
        <div>
          <strong>${bet.game}</strong><span class="bet-provider">${bet.provider}</span>
          <div class="bet-player"><span>${icon('user')}</span><span>${bet.user}</span></div>
        </div>
      </div>
      <div class="bet-value">
        <span class="multiplier ${bet.hot ? 'hot' : ''}">${bet.multiplier}</span>
        <strong>${bet.win}</strong><div class="bet-stake">Apostou ${bet.stake} · ${bet.time}</div>
      </div>
    </div>`;
  $('#latestBets').innerHTML = latestBets.map(bet => betRow(bet)).join('');
  const renderTopBets = period => {
    $('#topBets').innerHTML = topBetSets[period].map((bet, index) => betRow(bet, index + 1)).join('');
  };
  renderTopBets('today');
  $$('.bet-tabs button').forEach(button => button.addEventListener('click', () => {
    $$('.bet-tabs button').forEach(item => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    renderTopBets(button.dataset.period);
  }));

  const sidebar = $('#sidebar');
  const backdrop = $('#sidebarBackdrop');
  let menuReturnFocus = null;
  const syncSidebarA11y = () => {
    const hidden = innerWidth <= 1200 && !sidebar.classList.contains('open');
    sidebar.inert = hidden;
    sidebar.setAttribute('aria-hidden', String(hidden));
  };
  const openMenu = trigger => {
    menuReturnFocus = trigger || document.activeElement;
    sidebar.classList.add('open');
    backdrop.hidden = false;
    document.body.classList.add('menu-open');
    $('#openMenu').setAttribute('aria-expanded', 'true');
    syncSidebarA11y();
    $('#closeMenu').focus();
  };
  const closeMenu = (restoreFocus = true) => {
    const wasOpen = sidebar.classList.contains('open');
    sidebar.classList.remove('open');
    backdrop.hidden = true;
    document.body.classList.remove('menu-open');
    $('#openMenu').setAttribute('aria-expanded', 'false');
    syncSidebarA11y();
    if (wasOpen && restoreFocus && menuReturnFocus) menuReturnFocus.focus();
  };
  $('#openMenu').addEventListener('click', event => openMenu(event.currentTarget));
  $('#mobileMenuButton').addEventListener('click', event => openMenu(event.currentTarget));
  $('#closeMenu').addEventListener('click', () => closeMenu());
  backdrop.addEventListener('click', () => closeMenu());
  $$('a', sidebar).forEach(link => link.addEventListener('click', () => closeMenu(false)));
  document.addEventListener('keydown', event => {
    if (!sidebar.classList.contains('open')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = $$('a[href], button:not([disabled])', sidebar).filter(element => !element.inert && element.getClientRects().length);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  syncSidebarA11y();

  const slides = $$('.hero-slide');
  const track = $('.hero-track');
  const dots = $('.hero-dots');
  let heroIndex = 0;
  const perView = () => innerWidth <= 990 ? 1 : 2;
  const maxHeroIndex = () => slides.length - perView();
  const buildDots = () => {
    dots.innerHTML = Array.from({length:maxHeroIndex() + 1}, (_, index) => `<button aria-label="Ir para o banner ${index + 1}" aria-pressed="${index === heroIndex}"></button>`).join('');
    $$('button', dots).forEach((button, index) => button.addEventListener('click', () => { heroIndex = index; updateHero(); }));
  };
  const updateHero = () => {
    heroIndex = Math.max(0, Math.min(heroIndex, maxHeroIndex()));
    const gap = perView() === 1 ? 0 : 16;
    const offset = (slides[0].getBoundingClientRect().width + gap) * heroIndex;
    track.style.transform = `translate3d(-${offset}px,0,0)`;
    slides.forEach((slide, index) => {
      const visible = index >= heroIndex && index < heroIndex + perView();
      slide.inert = !visible;
      slide.setAttribute('aria-hidden', String(!visible));
    });
    $$('button', dots).forEach((button, index) => {
      button.classList.toggle('active', index === heroIndex);
      button.setAttribute('aria-pressed', String(index === heroIndex));
    });
  };
  const moveHero = direction => {
    heroIndex = heroIndex + direction > maxHeroIndex() ? 0 : heroIndex + direction < 0 ? maxHeroIndex() : heroIndex + direction;
    updateHero();
  };
  $('.hero-prev').addEventListener('click', () => moveHero(-1));
  $('.hero-next').addEventListener('click', () => moveHero(1));
  buildDots();
  updateHero();
  let resizeTimer;
  addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { heroIndex = 0; buildDots(); updateHero(); }, 150);
    if (innerWidth > 1200) closeMenu(false);
    else syncSidebarA11y();
  });
  const hero = $('.hero');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let heroTimer = null;
  let heroHovered = false;
  let heroFocused = false;
  let heroInteracted = false;
  const syncHeroTimer = () => {
    clearInterval(heroTimer);
    heroTimer = null;
    if (!reducedMotion && !heroHovered && !heroFocused && !heroInteracted) {
      heroTimer = setInterval(() => moveHero(1), 6500);
    }
  };
  hero.addEventListener('mouseenter', () => { heroHovered = true; syncHeroTimer(); });
  hero.addEventListener('mouseleave', () => { heroHovered = false; syncHeroTimer(); });
  hero.addEventListener('focusin', () => { heroFocused = true; syncHeroTimer(); });
  hero.addEventListener('focusout', event => {
    heroFocused = hero.contains(event.relatedTarget);
    syncHeroTimer();
  });
  hero.addEventListener('touchstart', () => { heroInteracted = true; syncHeroTimer(); }, {passive:true});
  hero.addEventListener('pointerdown', () => { heroInteracted = true; syncHeroTimer(); });
  syncHeroTimer();

  $$('[data-rail]').forEach(button => button.addEventListener('click', () => {
    const rail = document.getElementById(button.dataset.rail);
    rail.scrollBy({left:Number(button.dataset.direction) * rail.clientWidth * .8, behavior:'smooth'});
  }));

  $$('.faq-item h3 button').forEach(button => button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    $('.faq-answer', button.closest('.faq-item')).hidden = expanded;
  }));

  const backToTop = $('#backToTop');
  addEventListener('scroll', () => backToTop.classList.toggle('visible', scrollY > 650), {passive:true});
  backToTop.addEventListener('click', () => scrollTo({top:0, behavior:'smooth'}));

  const searchDialog = $('#searchDialog');
  const searchInput = $('#searchInput');
  const searchResults = $('#searchResults');
  const searchHint = $('#searchHint');
  const renderSearch = () => {
    const term = normalize(searchInput.value.trim());
    if (term.length < 2) {
      searchResults.innerHTML = '';
      searchHint.textContent = 'Digite pelo menos 2 letras para pesquisar.';
      return;
    }
    const matches = assets.games.filter(game => normalize(game.name).includes(term));
    searchHint.textContent = matches.length ? `${matches.length} jogo(s) encontrado(s).` : 'Nenhum jogo encontrado.';
    searchResults.innerHTML = matches.map(game => `
      <a class="search-result" href="${casinoUrl}"><img src="${game.image}" alt=""><span>${escapeHtml(game.name)}</span></a>`).join('');
  };
  $$('.search-trigger').forEach(button => button.addEventListener('click', () => {
    searchDialog.showModal();
    searchInput.value = '';
    renderSearch();
    searchInput.focus();
  }));
  $('#closeSearch').addEventListener('click', () => searchDialog.close());
  searchInput.addEventListener('input', renderSearch);
  searchDialog.addEventListener('click', event => {
    const rect = searchDialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) searchDialog.close();
  });

  document.addEventListener('error', event => {
    if (event.target instanceof HTMLImageElement) {
      event.target.parentElement.classList.add('image-fallback');
      event.target.style.visibility = 'hidden';
    }
  }, true);
})();
