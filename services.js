/* services.js
   Put this file next to services.html and style.css
   Images expected in ./images/work1.jpg ... ./images/work30.jpg
*/

(function(){
  /* CONFIG */
  const TOTAL = 30;                 // number of products (keeps internal logic consistent)
  const INITIAL = 12;               // items shown initially
  const LOAD_MORE = 6;              // added each "Load more" click
  const gallery = document.getElementById('gallery');
  const loadMoreBtn = document.getElementById('loadMore');
  const searchInput = document.getElementById('searchInput');
  const filterBtns = document.querySelectorAll('.filter-btn');

  /* --- ITEMS: edit titles here to rename projects --- */
  const items = [
    { id: 1,  thumb: 'images/work1.jpg',  full: 'images/work1.jpg',  title: 'Large,gridded glass structure',   category: 'windows' },
    { id: 2,  thumb: 'images/work2.jpg',  full: 'images/work2.jpg',  title: 'Storey Building glass fixed',     category: 'windows' },
    { id: 3,  thumb: 'images/work3.jpg',  full: 'images/work3.jpg',  title: 'Aluminium double door',          category: 'doors' },
    { id: 4,  thumb: 'images/work4.jpg',  full: 'images/work4.jpg',  title: 'Sliding Door',       category: 'doors' },
    { id: 5,  thumb: 'images/work5.jpg',  full: 'images/work5.jpg',  title: 'Casemate Window',         category: 'windows' },
    { id: 6,  thumb: 'images/work6.jpg',  full: 'images/work6.jpg',  title: 'Sliding window',       category: 'windows' },
    { id: 7,  thumb: 'images/work7.jpg',  full: 'images/work7.jpg',  title: 'Alluminium single door',          category: 'doors' },
    { id: 8,  thumb: 'images/work8.jpg',  full: 'images/work8.jpg',  title: 'Mwatate storey building glass fixed', category: 'Windows' },
    { id: 9,  thumb: 'images/work9.jpg',  full: 'images/work9.jpg',  title: 'Sliding Window',          category: 'Windows' },
    { id: 10, thumb: 'images/work10.jpg', full: 'images/work10.jpg', title: 'Casemate window',         category: 'windows' },
    { id: 11, thumb: 'images/work11.jpg', full: 'images/work11.jpg', title: 'Sliding windows',         category: 'windows' },
    { id: 12, thumb: 'images/work12.jpg', full: 'images/work12.jpg', title: 'Mirror',           category: 'custom' },
    { id: 13, thumb: 'images/work13.jpg', full: 'images/work13.jpg', title: 'Sliding Door',               category: 'doors' },
    { id: 14, thumb: 'images/work14.jpg', full: 'images/work14.jpg', title: 'Casemet Window',            category: 'windows' },
    { id: 15, thumb: 'images/work15.jpg', full: 'images/work15.jpg', title: 'Stainless steel',    category: 'railings' },
    { id: 16, thumb: 'images/work16.jpg', full: 'images/work16.jpg', title: 'Sliding Windows',       category: 'windows' },
    { id: 17, thumb: 'images/work17.jpg', full: 'images/work17.jpg', title: 'Sliding windows',             category: 'windows' },
    { id: 18, thumb: 'images/work18.jpg', full: 'images/work18.jpg', title: 'Sliding window', category: 'windows' },
    { id: 19, thumb: 'images/work19.jpg', full: 'images/work19.jpg', title: 'Stainless steel Handrail',category:'railing' },
    { id: 20, thumb: 'images/work20.jpg', full: 'images/work20.jpg', title: 'Alluminium door',         category: 'door' },
    { id: 21, thumb: 'images/work21.jpg', full: 'images/work21.jpg', title: 'Sliding windows',         category: 'windows' },
    { id: 22, thumb: 'images/work22.jpg', full: 'images/work22.jpg', title: 'Bathroom Partition',       category: 'partitions' },
    { id: 23, thumb: 'images/work23.jpg', full: 'images/work23.jpg', title: 'Alluminium Podium',            category: 'custom' },
    { id: 24, thumb: 'images/work24.jpg', full: 'images/work24.jpg', title: 'Partitioning',     category: 'partitions' },
    { id: 25, thumb: 'images/work25.jpg', full: 'images/work25.jpg', title: 'Butchery partitoning',           category: 'partitions' },
    { id: 26, thumb: 'images/work26.jpg', full: 'images/work26.jpg', title: 'Double Door sliding door',               category: 'doors' },
    { id: 27, thumb: 'images/work27.jpg', full: 'images/work27.jpg', title: 'Ofice Partioning',        category: 'partitions' },
    { id: 28, thumb: 'images/work28.jpg', full: 'images/work28.jpg', title: 'multi folding shower screen door',    category: 'doors' },
    { id: 29, thumb: 'images/work29.jpg', full: 'images/work29.jpg', title: 'partitions',   category: 'partitons' },
    { id: 30, thumb: 'images/work30.jpg', full: 'images/work30.jpg', title: 'Partioning',     category: 'partions' }
  ];

  /* state */
  let rendered = 0;
  let activeFilter = 'all';
  let activeSearch = '';

  /* helpers */
  function createCard(item){
    const fig = document.createElement('figure');
    fig.className = 'thumb';
    fig.tabIndex = 0;
    fig.dataset.id = item.id;
    fig.dataset.category = item.category;
    fig.setAttribute('aria-label', item.title);

    const wrap = document.createElement('div');
    wrap.className = 'thumb-imgwrap';
    wrap.style.backgroundImage = `url(\"${item.thumb}\")`;

    const img = document.createElement('img');
    img.className = 'thumb-img blurred';
    img.dataset.src = item.thumb;
    img.alt = item.title;
    img.loading = 'lazy';
    img.decoding = 'async';

    const cap = document.createElement('figcaption');
    cap.textContent = item.title;

    wrap.appendChild(img);
    fig.appendChild(wrap);
    fig.appendChild(cap);
    return fig;
  }

  function passesFilterAndSearch(item){
    const matchesFilter = (activeFilter === 'all') || (item.category === activeFilter);
    const matchesSearch = item.title.toLowerCase().includes(activeSearch);
    return matchesFilter && matchesSearch;
  }

  function renderNextBatch(count){
    let added = 0;
    let i = rendered;
    while (i < items.length && added < count){
      const item = items[i];
      if (passesFilterAndSearch(item)){
        gallery.appendChild(createCard(item));
        added++;
      }
      i++;
    }
    rendered = i;
    if (!hasMoreToRender()) loadMoreBtn.style.display = 'none';
    else loadMoreBtn.style.display = 'inline-block';
    attachLazyObserver();
  }

  function resetAndRender(){
    gallery.innerHTML = '';
    rendered = 0;
    loadMoreBtn.style.display = 'inline-block';
    renderNextBatch(INITIAL);
  }

  function hasMoreToRender(){
    for (let j = rendered; j < items.length; j++){
      if (passesFilterAndSearch(items[j])) return true;
    }
    return false;
  }

  /* filters */
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      resetAndRender();
    });
  });

  /* search (debounced) */
  let searchTimer = null;
  searchInput.addEventListener('input', (e) => {
    activeSearch = e.target.value.trim().toLowerCase();
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      resetAndRender();
    }, 220);
  });

  /* load more */
  loadMoreBtn.addEventListener('click', () => renderNextBatch(LOAD_MORE));

  /* LAZY LOAD + BLUR-TO-SHARP */
  let io = null;
  function attachLazyObserver(){
    if (io) io.disconnect();
    const imgs = document.querySelectorAll('.thumb-img.blurred');
    if (!('IntersectionObserver' in window)){
      imgs.forEach(loadImg);
      return;
    }
    io = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting){
          loadImg(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '120px 0px' });
    imgs.forEach(img => io.observe(img));
  }

  function loadImg(img){
    const src = img.dataset.src;
    if (!src) return;
    const tmp = new Image();
    tmp.onload = () => {
      img.src = src;
      img.classList.remove('blurred');
      img.classList.add('loaded');
      const wrap = img.closest('.thumb-imgwrap');
      if (wrap) wrap.style.filter = 'none';
    };
    tmp.onerror = () => { /* keep placeholder if missing */ };
    tmp.src = src;
  }

  /* LIGHTBOX (prev/next/keyboard) */
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lbImage');
  const lbCaption = document.getElementById('lbCaption');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  let currentIdx = -1; // index in items[]

  function openLightboxByItemIndex(idx){
    const it = items[idx];
    if (!it) return;
    lbImage.src = it.full;
    lbImage.alt = it.title;
    lbCaption.textContent = it.title;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    currentIdx = idx;
  }

  function closeLightbox(){
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden','true');
    lbImage.src = '';
    document.body.style.overflow = '';
    currentIdx = -1;
  }

  function findNextVisible(fromIdx){
    for (let i = fromIdx + 1; i < items.length; i++){
      if (passesFilterAndSearch(items[i])) return i;
    }
    // wrap around
    for (let i = 0; i <= fromIdx; i++){
      if (passesFilterAndSearch(items[i])) return i;
    }
    return fromIdx;
  }
  function findPrevVisible(fromIdx){
    for (let i = fromIdx - 1; i >= 0; i--){
      if (passesFilterAndSearch(items[i])) return i;
    }
    for (let i = items.length - 1; i >= fromIdx; i--){
      if (passesFilterAndSearch(items[i])) return i;
    }
    return fromIdx;
  }

  /* open on thumbnail click / keyboard (Enter/Space) */
  gallery.addEventListener('click', (e) => {
    const fig = e.target.closest('.thumb');
    if (!fig) return;
    const id = Number(fig.dataset.id);
    const idx = items.findIndex(it => it.id === id);
    if (idx >= 0) openLightboxByItemIndex(idx);
  });
  gallery.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const fig = e.target.closest('.thumb');
      if (!fig) return;
      const id = Number(fig.dataset.id);
      const idx = items.findIndex(it => it.id === id);
      if (idx >= 0) openLightboxByItemIndex(idx);
      e.preventDefault();
    }
  });

  lbClose.addEventListener('click', closeLightbox);
  lbNext.addEventListener('click', () => {
    const next = findNextVisible(currentIdx);
    openLightboxByItemIndex(next);
  });
  lbPrev.addEventListener('click', () => {
    const prev = findPrevVisible(currentIdx);
    openLightboxByItemIndex(prev);
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('open')){
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') { const next = findNextVisible(currentIdx); openLightboxByItemIndex(next); }
      if (e.key === 'ArrowLeft') { const prev = findPrevVisible(currentIdx); openLightboxByItemIndex(prev); }
    }
  });

  /* HAMBURGER (simple) */
  (function(){
    const burger = document.getElementById('burger');
    const nav = document.querySelector('.nav-links');
    if (!burger) return;
    burger.addEventListener('click', () => {
      const expanded = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('nav-open');
    });
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.addEventListener('click', () => {
        nav.classList.remove('nav-open');
        burger.setAttribute('aria-expanded','false');
      });
    });
  })();

  /* initial rendering helpers */
  function initial(){
    renderNext(); // defined below
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  function renderNext(){
    const toAdd = (rendered === 0) ? INITIAL : LOAD_MORE;
    renderNextBatch(toAdd);
  }

  /* start */
  initial();
})();