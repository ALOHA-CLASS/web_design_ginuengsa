$(function() {
  // 가로 100% 멀티메뉴
  $(".main, .sub").on("mouseover", function() { $(".sub").stop().slideDown(); });
  $(".main, .sub").on("mouseout", function() { $(".sub").stop().slideUp(); });

  // 슬라이드(세로 무한반복)
  const speed = 500, time = 2000;
  const $slide = $(".slide");
  const $box = $(".slides");
  const size = $slide.height();
  $box.height(size * $slide.length);
  setInterval(function() {
    $box.animate({ top: -size }, speed, function() {
      $box.css("top", "0");
      $box.append($(".slide").first());
    });
  }, time);

  // 레이어 팝업
  $(".btn-modal").on("click", function() { $("#modal").toggle(); });
});
