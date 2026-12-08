// Tårnene: klodserne falder på plads, når forløbet kommer i syne.
// Klik på en klods i tårnet åbner den i listen, og omvendt.
(function () {
  document.documentElement.classList.add("js");
  var rows = document.querySelectorAll(".forloeb-list > li");
  rows.forEach(function (row) {
    var tower = row.querySelector(".tower");
    if (!tower) return;
    var bricks = tower.querySelectorAll(".tb");
    var items = row.querySelectorAll(".klodser details");

    function mark() {
      var open = -1;
      items.forEach(function (d, i) { if (d.open) open = i; });
      bricks.forEach(function (b, i) { b.classList.toggle("on", i === open); });
      tower.classList.toggle("has-on", open > -1);
    }
    items.forEach(function (d, i) {
      d.addEventListener("toggle", function () {
        if (d.open) items.forEach(function (o, j) { if (j !== i) o.open = false; });
        mark();
      });
    });
    bricks.forEach(function (b, i) {
      b.addEventListener("click", function () {
        if (!items[i]) return;
        items[i].open = !items[i].open;
        items[i].querySelector("summary").focus({ preventScroll: true });
      });
    });

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { tower.classList.add("in"); io.disconnect(); }
        });
      }, { threshold: 0.35 });
      io.observe(tower);
    } else {
      tower.classList.add("in");
    }
  });
})();
