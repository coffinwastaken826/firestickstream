// FirestickStream v1: mobile nav toggle and footer year
(function () {
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });
  }
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Homepage hero slider: auto-rotate every 6s, crossfade, arrows, pause on hover
  var slider = document.getElementById('heroSlider');
  if (slider) {
    var slides = slider.querySelectorAll('.hero-slide');
    var prevBtn = document.getElementById('heroPrev');
    var nextBtn = document.getElementById('heroNext');
    var current = 0;
    var timer = null;
    var DELAY = 6000;
    function show(n) {
      slides[current].classList.remove('active');
      current = (n + slides.length) % slides.length;
      slides[current].classList.add('active');
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function start() { stop(); timer = setInterval(function () { show(current + 1); }, DELAY); }
    if (prevBtn) prevBtn.addEventListener('click', function () { show(current - 1); start(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { show(current + 1); start(); });
    start();
  }

  // 3D tilt on cards: follows the mouse, max 5 degrees, fine pointers only
  if (window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var tiltEls = document.querySelectorAll('.plan, .blog-card, .device, .card, .step, .channel, .contact-card, .live-tv');
    tiltEls.forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--ry', (x * 5).toFixed(2) + 'deg');
        el.style.setProperty('--rx', (-y * 5).toFixed(2) + 'deg');
      });
      el.addEventListener('mouseleave', function () {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    });
  }

  // Live TV category switcher: chips swap the photo, badge and caption
  var liveTv = document.querySelector('.live-tv');
  if (liveTv) {
    var liveImg = liveTv.querySelector('img');
    var liveBadge = liveTv.querySelector('.live-badge');
    var liveBarTitle = liveTv.querySelector('.live-bar b');
    var livePlay = liveTv.querySelector('.live-play');
    var cats = {
      'live-sport': { img: 'assets/live-sport.webp', title: 'Watching now: Live Sport in 4K', live: true },
      'movies': { img: 'assets/live-movies.webp', title: 'Watching now: Movie Night in 4K', live: false, label: 'MOVIES' },
      'sky-sports': { img: 'assets/live-sky-sports.webp', title: 'Watching now: Sky Sports in 4K', live: true },
      'kids': { img: 'assets/live-kids.webp', title: 'Watching now: Kids in 4K', live: false, label: 'KIDS' },
      'news': { img: 'assets/live-news.webp', title: 'Watching now: News in 4K', live: true }
    };
    Object.keys(cats).forEach(function (k) { var im = new Image(); im.src = cats[k].img; });
    document.querySelectorAll('.live-chips .chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        var cat = cats[chip.getAttribute('data-cat')];
        if (!cat || chip.classList.contains('hot')) return;
        document.querySelectorAll('.live-chips .chip').forEach(function (c) { c.classList.remove('hot'); });
        chip.classList.add('hot');
        liveTv.classList.add('switching');
        setTimeout(function () {
          liveImg.src = cat.img;
          liveImg.alt = cat.title.replace('Watching now: ', '') + ' on a big TV in a dark living room';
          liveBarTitle.textContent = cat.title;
          if (cat.live) {
            liveBadge.innerHTML = '<i></i>LIVE';
            liveBadge.classList.remove('not-live');
          } else {
            liveBadge.textContent = cat.label;
            liveBadge.classList.add('not-live');
          }
          liveTv.classList.remove('switching');
        }, 280);
      });
    });
    if (livePlay) {
      livePlay.addEventListener('click', function () {
        var playing = liveTv.classList.toggle('playing');
        livePlay.setAttribute('aria-label', playing ? 'Pause' : 'Play');
        livePlay.querySelector('.icon-play').style.display = playing ? 'none' : '';
        livePlay.querySelector('.icon-pause').style.display = playing ? '' : 'none';
      });
    }
  }
})();
