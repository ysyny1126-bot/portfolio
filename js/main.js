// 이 파일이 하는 일은 두 가지:
// 1) 휴대폰 화면에서 메뉴 열고 닫기
// 2) 대표 프로젝트 폴더 열고 닫기 (한 번에 하나만 열림)

// ---------- 1) 휴대폰 메뉴 ----------
(function () {
  var button = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (!button || !nav) return;

  function setOpen(open) {
    nav.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? '닫기' : '메뉴';
  }

  button.addEventListener('click', function () {
    setOpen(!nav.classList.contains('open'));
  });

  // 메뉴 항목을 누르면 메뉴를 닫는다
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });

  // Esc 키로 닫고, 버튼으로 초점을 돌려준다
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setOpen(false);
      button.focus();
    }
  });
})();

// ---------- 2) 프로젝트 폴더 ----------
// HTML에는 모든 설명이 펼쳐진 상태로 적혀 있다(자바스크립트가 꺼져 있어도 내용을 읽을 수 있게).
// 페이지가 열리면 여기서 모두 접는다.
(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.folder-btn'));
  if (!buttons.length) return;

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function panelOf(btn) {
    return document.getElementById(btn.getAttribute('aria-controls'));
  }

  function setFolder(btn, open) {
    btn.setAttribute('aria-expanded', String(open));
    panelOf(btn).hidden = !open;
  }

  // 폴더 제목이 화면 위로 벗어나 있으면 제목이 보이게 스크롤
  function showTop(btn) {
    var top = btn.getBoundingClientRect().top;
    if (top < 70 || top > window.innerHeight * 0.6) {
      btn.closest('.folder').scrollIntoView({ block: 'start', behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  function openOnly(target) {
    buttons.forEach(function (btn) { setFolder(btn, btn === target); });
  }

  // 처음에는 모두 접기
  buttons.forEach(function (btn) { setFolder(btn, false); });

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        setFolder(btn, false);
      } else {
        openOnly(btn);
        showTop(btn);
      }
    });
  });

  // 주소 끝이 #knut 처럼 프로젝트를 가리키면 그 폴더를 연다
  function openFromHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    var folder = document.getElementById(id);
    if (!folder || !folder.classList.contains('folder')) return;
    var btn = folder.querySelector('.folder-btn');
    openOnly(btn);
    folder.scrollIntoView({ block: 'start' });
  }
  openFromHash();
  window.addEventListener('hashchange', openFromHash);

  // 표지의 종이(#dul 같은 링크)를 같은 주소로 다시 눌러도 폴더가 열리게
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href^="#"]');
    if (!link) return;
    if (link.getAttribute('href') === location.hash) openFromHash();
  });
})();
