// Interacciones del sitio MALI
$(document).ready(function () {
  // Menú responsive para móviles
  $('.menu-toggle').on('click', function () {
    const nav = $('.main-nav');
    const opened = nav.hasClass('open');
    nav.toggleClass('open');
    $(this).attr('aria-expanded', String(!opened));
  });

  // Plugin jQuery bxSlider: galería deslizante de la página de visita
  if ($('.art-slider').length && $.fn.bxSlider) {
    $('.art-slider').bxSlider({
      minSlides: 1,
      maxSlides: 2,
      slideWidth: 460,
      slideMargin: 18,
      moveSlides: 1,
      pager: true,
      controls: true,
      responsive: true,
      auto: false
    });
  }

  // Modal dinámico de Bootstrap en la página Colección
  $('#infoModal').on('show.bs.modal', function (event) {
    const button = $(event.relatedTarget);
    $(this).find('.modal-title').text(button.data('title') || 'Colección');
    $(this).find('.modal-body').text(button.data('info') || 'Descubre más sobre las colecciones del museo.');
  });
});