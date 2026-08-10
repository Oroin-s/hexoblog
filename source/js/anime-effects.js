/* Oroin 二次元动态特效：星光、粒子、鼠标光晕 */
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState !== 'loading') document.addEventListener('DOMContentLoaded', fn);
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var canvas = document.createElement('canvas');
    canvas.id = 'oroin-stars';
    canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1;opacity:.7;';
    document.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    var particles = [];
    var mouse = { x: -1000, y: -1000 };

    function resize() {
      var ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = innerWidth * ratio;
      canvas.height = innerHeight * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function makeParticle() {
      return {
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: Math.random() * 1.8 + .4,
        vx: (Math.random() - .5) * .18,
        vy: (Math.random() - .5) * .18,
        hue: Math.random() > .5 ? 330 : 265,
        alpha: Math.random() * .65 + .25
      };
    }

    function init() {
      particles = [];
      var count = innerWidth < 700 ? 35 : 75;
      for (var i = 0; i < count; i++) particles.push(makeParticle());
    }

    function draw() {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      particles.forEach(function (p) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -5) p.x = innerWidth + 5;
        if (p.x > innerWidth + 5) p.x = -5;
        if (p.y < -5) p.y = innerHeight + 5;
        if (p.y > innerHeight + 5) p.y = -5;
        var dx = p.x - mouse.x, dy = p.y - mouse.y;
        var distance = Math.sqrt(dx * dx + dy * dy);
        var glow = distance < 140 ? 1.8 : 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * glow, 0, Math.PI * 2);
        ctx.fillStyle = 'hsla(' + p.hue + ', 90%, 78%, ' + p.alpha + ')';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#ff72ad';
        ctx.fill();
        ctx.shadowBlur = 0;
      });
      requestAnimationFrame(draw);
    }

    addEventListener('resize', function () { resize(); init(); });
    addEventListener('mousemove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; });
    resize(); init(); draw();

    var style = document.createElement('style');
    style.textContent = '#oroin-stars{mix-blend-mode:screen}@media(max-width:700px){#oroin-stars{opacity:.4}}';
    document.head.appendChild(style);
  });
})();