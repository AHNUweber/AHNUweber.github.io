/* Soviet Industrial 主题脚本：移动端菜单 + 站内检索 */
(function () {
  'use strict';

  /* ---------- 移动端导航开关 ---------- */
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
  }

  /* ---------- 站内检索 ---------- */
  var input = document.getElementById('search-input');
  var resultBox = document.getElementById('search-result');
  var posts = (window.__SITE__ && window.__SITE__.posts) || [];

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function renderResults(list) {
    if (!resultBox) return;
    if (!list.length) {
      resultBox.innerHTML = '<div class="sr-empty">未检索到相关条目</div>';
      resultBox.classList.add('open');
      return;
    }
    resultBox.innerHTML = list.map(function (p) {
      var excerpt = p.excerpt ? p.excerpt.slice(0, 60) : '（无摘要）';
      return '<a href="' + p.path + '">' +
        '<div class="sr-title">' + p.title + '</div>' +
        '<div class="sr-meta">' + p.date + ' · ' + excerpt + '</div>' +
        '</a>';
    }).join('');
    resultBox.classList.add('open');
  }

  if (input && resultBox) {
    input.addEventListener('input', function () {
      var kw = input.value.trim().toLowerCase();
      if (!kw) {
        resultBox.classList.remove('open');
        resultBox.innerHTML = '';
        return;
      }
      var re = new RegExp(escapeRegExp(kw), 'i');
      var matched = posts.filter(function (p) {
        return re.test(p.title) || re.test(p.excerpt);
      }).slice(0, 10);
      renderResults(matched);
    });

    document.addEventListener('click', function (e) {
      if (!resultBox.contains(e.target) && e.target !== input) {
        resultBox.classList.remove('open');
      }
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var first = resultBox.querySelector('a');
        if (first) window.location.href = first.href;
      }
    });
  }

  /* ---------- 文章目录：当前章节高亮 ---------- */
  var tocLinks = document.querySelectorAll('.post-toc a');
  if (tocLinks.length) {
    var headings = Array.prototype.map.call(
      document.querySelectorAll('.post-content h1, .post-content h2, .post-content h3, .post-content h4'),
      function (h) { return h; }
    );
    function onScroll() {
      var pos = window.scrollY + 120;
      var current = null;
      headings.forEach(function (h) {
        if (h.offsetTop <= pos) current = h.id;
      });
      tocLinks.forEach(function (a) {
        a.style.color = a.getAttribute('href') === '#' + current ? '#d4a017' : '';
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();
