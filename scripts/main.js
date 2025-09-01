"use strict";
function easeInOutQuart(t) {
  var e = t - 1;
  return t < 0.5 ? 8 * t * t * t * t : 1 - 8 * e * e * e * e;
}
function smoothScroll(t, e, i) {
  var r = $(window).scrollTop(),
    s = e - r,
    o = null;
  window.requestAnimationFrame(function t(e) {
    var n = e - (o = o || e),
      e = easeInOutQuart(n / i) * s + r;
    window.scrollTo(0, e), n < i && window.requestAnimationFrame(t);
  });
}
$(document).on("ready", function () {
  var t;
  1160 < $(window).width() &&
    ((t = new Swiper(".limitless__thumbs", {
      direction: "vertical",
      slidesPerView: 5,
      freeMode: !0,
      watchSlidesVisibility: !0,
      watchSlidesProgress: !0,
    })),
    new Swiper(".limitless__slider", {
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      thumbs: { swiper: t },
    })),
    $(".video__play").magnificPopup({
      items: { src: "#player", type: "inline" },
      callbacks: {
        close: function () {
          $(this.content).find("video")[0].pause();
        },
      },
    });
});
var plusbtn = $(".qtyPlus"),
  minusbtn = $(".qtyMinus"),
  qtyNum = $(".qtyNumber"),
  qtyCurrent = 1;
function changeQty() {
  if (
    ($(this).html() == plusbtn.html() && qtyCurrent++,
    $(this).html() == minusbtn.html())
  ) {
    if (1 == qtyCurrent) return;
    qtyCurrent--;
  }
  qtyNum.html(qtyCurrent);
}
plusbtn.on("click", changeQty),
  minusbtn.on("click", changeQty),
  $(document).on("click", ".nav__burger", function (t) {
    t.preventDefault(),
      $(".nav__burger").toggleClass("open"),
      $(".nav__links").toggleClass("menuOpen");
  }),
  $(document).on("click", 'a[href^="#"]', function (t) {
    var e = $(this).attr("href"),
      e = $(e);
    0 !== e.length &&
      (t.preventDefault(),
      e.offset().top,
      smoothScroll(
        $(window),
        $($(t.currentTarget).attr("href")).offset().top,
        600
      ),
      $(".nav__burger").removeClass("open"),
      $(".nav__links").removeClass("menuOpen"));
  });
