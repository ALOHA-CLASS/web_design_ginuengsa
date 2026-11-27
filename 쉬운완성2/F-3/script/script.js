$(function() {
  // 가로 100% 멀티메뉴
  $(".main, .sub").on("mouseover", function() { $(".sub").stop().slideDown(); });
  $(".main, .sub").on("mouseout", function() { $(".sub").stop().slideUp(); });

  // 슬라이드(가로 무한반복)
  const speed = 500, time = 2000;
  const $slide = $(".slide");
  const $box = $(".slides");
  const size = $slide.width();
  $box.width(size * $slide.length);
  setInterval(function() {
    $box.animate({ left: -size }, speed, function() {
      $box.css("left", "0");
      $box.append($(".slide").first());
    });
  }, time);

  // 탭
  $(".menu-item").on("click", function() {
    $(".content-item").toggle();
    $(".menu-item").toggleClass("active");
  });

  // 레이어 팝업
  $(".btn-modal").on("click", function() { $("#modal").toggle(); });
});
