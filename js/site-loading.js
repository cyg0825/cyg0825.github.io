/* 全站加载页逻辑：按首屏真实资源判定何时淡出。
   进度与结束条件都来自实际加载状态，而不是页面 load 时间的估算：
     —— 首屏内的图片（含懒加载占位图）必须真正就绪才结束
     —— 样式表解析完、字体就绪、连续两帧渲染后才撤掉遮罩
     —— 视口外的图片不阻塞，滚动到再加载
   供页面调用的 API：
     SiteLoading.track(promise)                 登记首屏要额外等待的资源
     SiteLoading.preloadImages(urls, onProgress, timeout)  预加载一组图片
     SiteLoading.busy(label, sub) -> release  复用遮罩显示一次“正在准备…”
     SiteLoading.progress(v) / show() / hide() */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var box = doc.getElementById('site-loading');
  if (!box) return;
  box.style.animation = 'none'; // CSS 里的失效兜底不再需要

  var bar = box.querySelector('.sl-bar');
  var pctEl = box.querySelector('.sl-pct');
  var titleEl = box.querySelector('.sl-title');
  var subEl = box.querySelector('.sl-sub');

  var MAX_WAIT = 12000, SCREEN_GRACE = 6000, MIN_SHOW = 420, FADE = 460, FONT_WAIT = 2500, CHECK_GAP = 200;
  var started = Date.now();
  var domReady = doc.readyState !== 'loading';
  var windowLoaded = doc.readyState === 'complete';
  var firstFinished = false, visible = true, lastCheck = 0;
  var taskTotal = 0, taskDone = 0;
  var ticker = null, watchdog = null, hideTimer = null;

  // 懒加载库把真实地址放在这些属性里，占位期 img 的 src 是一张 1px 的 data: 图
  var LAZY_ATTRS = ['data-lazy-src', 'data-src', 'data-original', 'data-lazy'];

  root.classList.add('site-loading-active', 'site-img-guard');

  function setProgress(v, label) {
    v = Math.max(0, Math.min(100, Math.round(v)));
    bar.style.width = v + '%';
    pctEl.textContent = v + '%';
    if (label) titleEl.textContent = label;
  }

  function lazySrc(img) {
    for (var i = 0; i < LAZY_ATTRS.length; i++) {
      var v = img.getAttribute(LAZY_ATTRS[i]);
      if (v) return v;
    }
    return '';
  }

  // 仍在占位：src 是兜底图，真实地址还没写进 src
  function isPlaceholder(img) {
    return (img.getAttribute('src') || '').indexOf('data:') === 0 && !!lazySrc(img);
  }

  // 真实就绪：src 已是网络地址、已下载完且有像素；加载失败的图视为已处理，不再阻塞
  function isReady(img) {
    if (img.classList.contains('site-img-failed')) return true;
    if (isPlaceholder(img)) return false;
    var src = img.getAttribute('src') || '';
    if (!src || src.indexOf('data:') === 0) return false;
    return img.complete && img.naturalWidth > 0;
  }

  function isRealImg(img) {
    var src = img.getAttribute('src') || '';
    if (!src) return false;
    if (isPlaceholder(img)) return true;
    return src.indexOf('data:') !== 0; // 纯装饰用的 data: 图不参与统计
  }

  // 首屏判定留 100px 余量，卡片淡入前宽高已确定，不受动画影响
  function inViewport(img) {
    var r = img.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    var vw = window.innerWidth || root.clientWidth, vh = window.innerHeight || root.clientHeight;
    return r.bottom > -100 && r.top < vh + 100 && r.right > -100 && r.left < vw + 100;
  }

  /* 统计口径按“是否已经开始下载”算，不按视口测量
     —— 还没开始的占位图不阻塞，否则滚动前永远不会结束
     —— 已经开始下载的图必须真正就绪，避免遮罩撤掉时露出空图框 */
  function imgStats(onlyScreen) {
    var list = doc.querySelectorAll('img[src]'), total = 0, done = 0;
    for (var i = 0; i < list.length; i++) {
      var img = list[i];
      if (!isRealImg(img)) continue;
      if (onlyScreen && isPlaceholder(img)) continue;
      total++;
      if (isReady(img)) done++;
    }
    return { total: total, done: done };
  }

  function stylesReady() {
    var links = doc.querySelectorAll('link[rel="stylesheet"]');
    for (var i = 0; i < links.length; i++) {
      var l = links[i];
      if (l.disabled || l.hasAttribute('data-sl-failed')) continue;      // 不生效的和已失败的样式表不阻塞
      if (l.media && l.media !== 'all' && window.matchMedia && !window.matchMedia(l.media).matches) continue;
      if (!l.sheet) return false;                                       // 还没拿到 CSSOM，说明样式表仍在路上
    }
    return true;
  }

  function tick() {
    if (firstFinished || !visible) return;
    var s = imgStats(true);
    // 进度由首屏图片与登记任务的完成比例决定，时间只做缓慢爬升，避免“看着快完成其实没加载”
    var total = s.total + taskTotal, done = s.done + taskDone;
    var cover = total ? done / total : (windowLoaded ? 1 : .35);
    var byReal = cover * 88;
    var byTime = Math.min(30, (Date.now() - started) / 400);
    setProgress(Math.max(6, Math.min(96, Math.max(byReal, byTime))));
    if (Date.now() - lastCheck > CHECK_GAP) { lastCheck = Date.now(); check(); }
  }
  function startTicker() { if (!ticker) ticker = setInterval(tick, 120); tick(); }
  function stopTicker() { if (ticker) { clearInterval(ticker); ticker = null; } }

  // 大量图片同时加载、DOM 批量插入时合并成一次重算，避免反复量布局
  var tickQueued = false;
  function scheduleTick() {
    if (tickQueued || firstFinished) return;
    tickQueued = true;
    setTimeout(function () { tickQueued = false; tick(); }, 150);
  }

  function markReady(img) {
    if (img.naturalWidth > 0 && !isPlaceholder(img)) img.classList.add('site-img-ready');
  }
  function scanImages() {
    var list = doc.querySelectorAll('img[src]');
    for (var i = 0; i < list.length; i++) {
      if (list[i].complete) markReady(list[i]);
    }
  }

  /* 占位图直接开始下载
     —— 懒加载库的触发时机常常晚于遮罩结束，先让真实地址写进 src
     —— 按文档顺序取前 20 张，首屏那几张一定在里面 */
  function eagerScreenImages() {
    var list = doc.querySelectorAll('img[src]'), n = 0;
    for (var i = 0; i < list.length && n < 20; i++) {
      var img = list[i];
      if (!isPlaceholder(img)) continue;
      var real = lazySrc(img);
      if (!real) continue;
      img.setAttribute('src', real);
      n++;
    }
  }

  // 捕获阶段：连 JS 动态插入的关卡图块、祝福卡片图片也一并受保护
  doc.addEventListener('load', function (e) {
    if (e.target && e.target.tagName === 'IMG') {
      e.target.classList.remove('site-img-failed');
      markReady(e.target);
    }
    scheduleTick();
  }, true);
  doc.addEventListener('error', function (e) {
    var t = e.target;
    if (!t) return;
    if (t.tagName === 'IMG') t.classList.add('site-img-failed');
    else if (t.tagName === 'LINK') t.setAttribute('data-sl-failed', ''); // 样式表挂了就别等，交给兜底
    scheduleTick();
  }, true);

  function hideOverlay() {
    if (!visible) return;
    visible = false;
    root.classList.remove('site-loading-active');
    box.classList.add('is-hidden');
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(function () { box.style.display = 'none'; }, FADE);
    stopTicker();
    if (mo) mo.disconnect();
  }

  function finish() {
    if (firstFinished) return;
    firstFinished = true;
    if (watchdog) clearTimeout(watchdog);
    setProgress(100, '加载完成');
    subEl.textContent = '马上就好…';
    // 字体未就绪时先渲染会闪一下空排版；等它就绪，再等两帧确认首屏真的画出来了
    var fonts = (doc.fonts && doc.fonts.ready) ? doc.fonts.ready : null;
    var waitFont = fonts ? Promise.race([fonts, new Promise(function (r) { setTimeout(r, FONT_WAIT); })]) : Promise.resolve();
    var waitMin = Math.max(0, MIN_SHOW - (Date.now() - started));
    Promise.all([waitFont, new Promise(function (r) { setTimeout(r, waitMin); })]).then(function () {
      requestAnimationFrame(function () {
        requestAnimationFrame(hideOverlay);
      });
    });
  }

  function check() {
    if (firstFinished || !domReady) return;
    if (taskDone < taskTotal) return;
    var s = imgStats(true);
    // 首屏图片必须真实就绪；但单张图慢到超过宽限期就不死等，避免整页卡在遮罩上
    if (s.done < s.total && Date.now() - started < SCREEN_GRACE) return;
    if (!windowLoaded) return;      // 脚本、样式与字体请求仍在跑
    if (!stylesReady()) return;     // 样式表 CSSOM 尚未可用，此时渲染就是空白
    finish();
  }

  // 首屏横幅用的是内联 background-image，没有 img 元素可等，单独登记成任务
  function trackBackgrounds() {
    var els = doc.querySelectorAll('[style*="background"]'), urls = [], seen = {};
    for (var i = 0; i < els.length && urls.length < 8; i++) {
      var styleText = els[i].getAttribute('style') || '';
      if (styleText.indexOf('url(') < 0) continue;
      if (!inViewport(els[i])) continue;
      var bg = window.getComputedStyle(els[i]).backgroundImage, m;
      var re = /url\((['"]?)([^'")]+)\1\)/g;
      while ((m = re.exec(bg))) {
        var u = m[2];
        if (u.indexOf('data:') === 0 || seen[u]) continue;
        seen[u] = 1;
        urls.push(u);
      }
    }
    urls.forEach(function (u) {
      var im = new Image();
      track(new Promise(function (res) {
        var settled = false, done = function () { if (!settled) { settled = true; res(); } };
        im.onload = done;
        im.onerror = done; // 背景图挂了就不等它，交给兜底
        im.src = u;
        if (im.complete) done();
      }));
    });
  }

  function showOverlay(label, sub) {
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
    box.style.display = '';
    box.classList.remove('is-hidden');
    visible = true;
    root.classList.add('site-loading-active');
    titleEl.textContent = label || '正在加载，请稍候…';
    subEl.textContent = sub || '页面与图片准备中';
    setProgress(6);
    startTicker();
  }

  function track(p) {
    if (!p || typeof p.then !== 'function') return;
    taskTotal++;
    var settle = function () { taskDone++; tick(); check(); };
    Promise.resolve(p).then(settle, settle);
    tick();
  }

  // 预加载一组图片，失败或超时都不阻塞页面；返回 Promise 供 track / busy 使用
  function preloadImages(urls, onProgress, timeout) {
    urls = urls || [];
    var total = urls.length;
    if (!total) return Promise.resolve();
    var done = 0, resolved = false;
    return new Promise(function (resolve) {
      var end = function () { if (!resolved) { resolved = true; resolve(); } };
      var timer = setTimeout(end, timeout || 8000);
      urls.forEach(function (url) {
        var img = new Image(), settled = false;
        var settle = function () {
          if (settled) return;
          settled = true;
          done++;
          if (onProgress) onProgress(Math.round(done / total * 100));
          if (done === total) { clearTimeout(timer); end(); }
        };
        img.onload = settle;
        img.onerror = settle;
        img.src = url;
        if (img.complete) settle();
      });
    });
  }

  window.SiteLoading = {
    track: track,
    preloadImages: preloadImages,
    progress: function (v, label) { if (visible) setProgress(v, label); },
    // 延迟 180ms 才显示，资源已在缓存时不闪一下遮罩
    busy: function (label, sub) {
      if (!firstFinished || visible) return function () {};
      var released = false;
      var timer = setTimeout(function () { showOverlay(label, sub); }, 180);
      return function () {
        if (released) return;
        released = true;
        clearTimeout(timer);
        if (visible) hideOverlay();
      };
    },
    show: function (label, sub) { if (firstFinished && !visible) showOverlay(label, sub); },
    hide: function () { if (firstFinished) hideOverlay(); }
  };

  // 懒加载库把 data-lazy-src 写进 src、脚本动态插入卡片时，立即重算一次
  var mo = window.MutationObserver ? new MutationObserver(scheduleTick) : null;
  if (mo && doc.body) {
    mo.observe(doc.body, {
      childList: true, subtree: true,
      attributes: true, attributeFilter: ['src'].concat(LAZY_ATTRS)
    });
  }

  function boot() { eagerScreenImages(); scanImages(); trackBackgrounds(); tick(); check(); }
  if (domReady) boot();
  else doc.addEventListener('DOMContentLoaded', function () { domReady = true; boot(); });
  if (!windowLoaded) window.addEventListener('load', function () { windowLoaded = true; scanImages(); tick(); check(); });
  watchdog = setTimeout(finish, MAX_WAIT);
  startTicker();
  check();
}());
