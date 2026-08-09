/* Oroin 二次元增强：一言 + APlayer */
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    /* 一言：放在首页标题下方 */
    var header = document.querySelector('#page-header.full_page .site-info');
    if (header && !document.querySelector('#oroin-hitokoto')) {
      var quote = document.createElement('div');
      quote.id = 'oroin-hitokoto';
      quote.textContent = '正在读取今日一言…';
      quote.style.cssText = 'margin:18px auto 0;max-width:720px;color:#ffd1e5;font-size:15px;text-shadow:0 0 12px rgba(255,114,173,.65);text-align:center;';
      header.appendChild(quote);

      fetch('https://v1.hitokoto.cn/?c=a&c=d&c=i')
        .then(function (res) { return res.json(); })
        .then(function (data) {
          quote.textContent = '「' + data.hitokoto + '」';
          if (data.from) quote.textContent += ' —— ' + data.from;
        })
        .catch(function () {
          quote.textContent = '愿你在自己的世界里闪闪发光。';
        });
    }

    /* APlayer：不自动播放，避免打扰访客 */
    if (typeof APlayer === 'undefined' || document.querySelector('#oroin-aplayer')) return;
    var playerBox = document.createElement('div');
    playerBox.id = 'oroin-aplayer';
    playerBox.style.cssText = 'position:fixed;left:18px;bottom:18px;width:310px;z-index:999;opacity:.94;';
    document.body.appendChild(playerBox);

    new APlayer({
      container: playerBox,
      mini: false,
      autoplay: false,
      theme: '#ff72ad',
      loop: 'all',
      order: 'list',
      preload: 'metadata',
      volume: 0.65,
      audio: [
        {
          name: 'A New Beginning',
          artist: '音乐播放器示例',
          url: 'https://cdn.jsdelivr.net/gh/DIYgod/APlayer@master/assets/洛天依 - 大鱼.mp3',
          cover: 'https://cdn.jsdelivr.net/gh/DIYgod/APlayer@master/assets/cover.jpg'
        }
      ]
    });
  });
})();