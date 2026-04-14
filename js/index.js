// scroll
function scrollTo() {
    $('.section-link').on('click', function (event) {
        let $anchor = $(this);
        $('html, body').stop().animate({
            scrollTop: $($anchor.attr('href')).offset().top - 49
        }, 700);
        event.preventDefault();
    });
}
scrollTo();

//menu mobile
function menuMobile() {
    $('.menu-mobile, .menu-mobile-ul').toggleClass('active');

    $('html').css('overflow-y', 'auto');
    $('.menu-mobile-ul').height(0);

    if ($('.menu-mobile').hasClass('active')) {
        $('html').css('overflow-y', 'hidden');
        $('.menu-mobile-ul').css('height', 'auto');

        const menuMobileUlHeight = $('.menu-mobile-ul').height();
        $('.menu-mobile-ul').height(0);

        setTimeout(function () {
            $('.menu-mobile-ul').height(menuMobileUlHeight + 'px');
        }, 0);

        return;
    }

    $('html').css('overflow-y', 'auto');
    $('.menu-mobile-ul').height(0);
}

$('#menuBtn').on('click', menuMobile);
$('.menu-mobile-ul li').on('click', menuMobile);

//slide section effect
function initAnimationScroll() {
    const sections = document.querySelectorAll('.slide-section');
    const windowHalfSize = window.innerHeight * .75;

    const animateScroll = () => {
        sections.forEach(item => {
            const sectionTop = item.getBoundingClientRect().top;

            const isSectionVisible = (sectionTop - windowHalfSize) < 0
            if (isSectionVisible) {
                item.classList.add('active')
            } else {
                item.classList.remove('active')
            }
        })

    }

    animateScroll()
    window.addEventListener('scroll', animateScroll)
}

initAnimationScroll();