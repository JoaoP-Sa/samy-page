// SMOOTHSCROLL
$(function () {
    $('.section-link').on('click', function (event) {
        let $anchor = $(this);
        $('html, body').stop().animate({
            scrollTop: $($anchor.attr('href')).offset().top - 49
        }, 700);
        event.preventDefault();
    });
});