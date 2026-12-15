
// =====================================================
// NOVIQ — ملف الجافاسكريبت (JS)
// =====================================================

(function () {
  // رابط فيديو الشركة
  // حط رابط الفيديو هنا لما يكون جاهز
  var VIDEO_URL = "";

  // اختصار لاختيار العناصر
  var $ = function (s) {
    return document.querySelector(s);
  };

  // تحديد إذا كان المستخدم يفضل تقليل الحركة
  var RM = matchMedia("(prefers-reduced-motion:reduce)").matches;

  // رسم النجوم والغبار المتحرك
  function stars(c, n, tint) {
    if (!c) return;

    var x = c.getContext("2d");
    var P = [];

    function sz() {
      c.width = innerWidth;
      c.height = innerHeight;
      P = [];

      for (var i = 0; i < n; i++) {
        P.push([
          Math.random() * c.width,
          Math.random() * c.height,
          Math.random() * 1.4 + 0.3,
          Math.random() * 6,
          Math.random() * 0.25 + 0.05
        ]);
      }
    }

    sz();
    addEventListener("resize", sz);

    function d(t) {
      x.clearRect(0, 0, c.width, c.height);

      P.forEach(function (p) {
        p[1] -= p[4];

        if (p[1] < 0) p[1] = c.height;

        x.globalAlpha =
          0.25 + 0.6 * Math.abs(Math.sin(t / 1500 + p[3]));

        x.fillStyle =
          tint && p[3] > 3.5 ? "#FFC36A" : "#F4F0E9";

        x.beginPath();
        x.arc(p[0], p[1], p[2], 0, 6.3);
        x.fill();
      });

      if (!RM || !c._s) {
        c._s = 1;
        requestAnimationFrame(d);
      }
    }

    requestAnimationFrame(d);
  }

  // تشغيل تأثيرات الخلفية
  stars($("#dust"), RM ? 0 : 90, true);
  stars($("#istars"), 140, false);

  /* ===== الانترو ===== */

  var intro = $("#intro");
  var img = $("#aimg");
  var done = false;
  var T = [];

  // تحديد نقطة التقريب داخل صورة الانترو
  function origin() {
    if (!img) return;

    var bw = img.clientWidth || innerWidth;
    var bh = img.clientHeight || innerHeight;
    var w = img.naturalWidth || 1;
    var h = img.naturalHeight || 1;

    var s = Math.max(bw / w, bh / h);
    var dw = w * s;
    var dh = h * s;

    var mob = innerWidth < 820;
    var px = mob ? 0.6 : 0;
    var sx = mob ? 0.8 : 0.7;

    img.style.transformOrigin =
      (bw - dw) * px + sx * dw + "px " +
      ((bh - dh) / 2 + 0.48 * dh) + "px";
  }

  if (img) {
    img.addEventListener("load", origin);
    addEventListener("resize", origin);
    origin();
  }

  // إنهاء الانترو
  function finish() {
    if (done) return;

    done = true;

    T.forEach(clearTimeout);

    if (intro) intro.classList.add("gone");

    document.body.style.overflow = "";

    setTimeout(function () {
      document.body.classList.add("live");
      reveal();
    }, 300);
  }

  // قفل السكرول أثناء الانترو
  document.body.style.overflow = "hidden";

  if (RM) {
    finish();
  } else {
    if ($("#istars")) {
      T.push(setTimeout(function () {
        $("#istars").style.opacity = 1;
      }, 200));
    }

    T.push(setTimeout(function () {
      if (intro) intro.classList.add("astro-on");
    }, 900));

    T.push(setTimeout(function () {
      if (intro) intro.classList.add("logo-on");
    }, 1800));

    T.push(setTimeout(function () {
      if (intro) intro.classList.add("release");
    }, 5300));

    T.push(setTimeout(finish, 6900));
  }

  // زر تخطي الانترو
  var skip = $("#skip");

  if (skip) {
    skip.addEventListener("click", finish);
  }

  /* ===== ظهور العناصر مع السكرول ===== */

  var io = null;

  try {
    io = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (
            e.isIntersecting &&
            document.body.classList.contains("live")
          ) {
            e.target.classList.add("in");
          }
        });
      },
      { threshold: 0.2 }
    );
  } catch (err) {
    io = null;
  }

  function reveal() {
    var els = document.querySelectorAll(".rv");

    function showAll() {
      els.forEach(function (el) {
        el.classList.add("in");
      });
    }

    if (!io) {
      showAll();
      return;
    }

    try {
      els.forEach(function (el) {
        io.observe(el);
      });
    } catch (err) {
      showAll();
    }
  }

  /* ===== حركة الخلفيات بين الأقسام ===== */

  var L = [].slice.call(document.querySelectorAll(".bg"));
  var S = [].slice.call(document.querySelectorAll("main>section"));
  var tops = [];
  var links = [].slice.call(document.querySelectorAll("nav a"));
  var last = -1;

  // حساب بداية كل قسم
  function calc() {
    tops = S.map(function (s) {
      return s.offsetTop;
    });

    upd();
  }

  // تحديث الخلفيات والقائمة حسب مكان السكرول
  function upd() {
    if (!S.length) return;

    var y = scrollY;
    var p = 0;
    var n = S.length;

    for (var i = 0; i < n - 1; i++) {
      if (y >= tops[i] && y < tops[i + 1]) {
        var diff = tops[i + 1] - tops[i];

        p = i + (diff === 0 ? 0 : (y - tops[i]) / diff);
        break;
      }

      if (i === n - 2 && y >= tops[n - 1]) {
        p = n - 1;
      }
    }

    var mo = innerWidth < 820 ? 0.42 : 1;

    L.forEach(function (l, i) {
      var t = p - i;
      var a = Math.abs(t);
      var o = Math.max(0, 1 - a * 1.4);

      l.style.visibility = o > 0 ? "visible" : "hidden";
      l.style.opacity = o * mo;

      l.style.transform = RM
        ? "none"
        : "translate3d(" + (-t * 5) + "vw,0,0) scale(" + (1 + t * 0.3) + ")";

      l.style.filter = RM
        ? "none"
        : "blur(" + a * 5 + "px)";
    });

    // تحديد الرابط النشط
    var k = Math.round(p);

    if (k !== last) {
      last = k;

      links.forEach(function (a) {
        a.classList.toggle("on", +a.dataset.s === k);
      });
    }
  }

  // تحديث عند السكرول
  addEventListener(
    "scroll",
    function () {
      requestAnimationFrame(upd);
    },
    { passive: true }
  );

  addEventListener("resize", calc);
  addEventListener("load", calc);

  calc();

  /* ===== قائمة الموبايل ===== */

  var nav = $("#nav");
  var mb = $("#mb");

  if (nav && mb) {
    // فتح وقفل القائمة
    mb.addEventListener("click", function () {
      var o = nav.classList.toggle("open");
      mb.setAttribute("aria-expanded", String(o));
    });

    // قفل القائمة بعد اختيار قسم
    links.forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        mb.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ===== نافذة الفيديو ===== */

  var vm = $("#vm");
  var v = $("#vid");

  if (VIDEO_URL && v) {
    v.src = VIDEO_URL;
    v.style.display = "block";

    var ve = $("#ve");

    if (ve) ve.style.display = "none";
  }

  // فتح نافذة الفيديو
  function op() {
    if (vm) vm.classList.add("open");
  }

  // قفل النافذة وإيقاف الفيديو
  function cl() {
    if (vm) vm.classList.remove("open");

    if (v && v.pause) {
      v.pause();
    }
  }

  var w1 = $("#w1");
  var w2 = $("#w2");
  var vc = $("#vc");

  if (w1) w1.addEventListener("click", op);
  if (w2) w2.addEventListener("click", op);
  if (vc) vc.addEventListener("click", cl);

  if (vm) {
    vm.addEventListener("click", function (e) {
      if (e.target === vm) cl();
    });
  }

  // إغلاق النافذة بزر Escape
  addEventListener("keydown", function (e) {
    if (e.key === "Escape") cl();
  });

})();
