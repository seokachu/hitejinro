(function () {
  var cur = document.currentScript.dataset.current;
  var items = [
    ['a', 'a-fresh.html', 'A 청량'],
    ['b', 'b-heritage.html', 'B 헤리티지'],
    ['c', 'c-pop.html', 'C 팝'],
    ['d', 'd-fresh-pop.html', 'D 청량+팝']
  ];
  var nav = document.createElement('nav');
  nav.className = 'concept-switcher';
  nav.setAttribute('aria-label', '시안 전환');
  items.forEach(function (it) {
    var a = document.createElement('a');
    a.href = it[1];
    a.textContent = it[2];
    if (it[0] === cur) a.setAttribute('aria-current', 'page');
    nav.appendChild(a);
  });
  document.body.appendChild(nav);
})();
