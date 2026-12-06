// title parallax effect on scroll
const $siteBranding = $('.site-branding');

$(window).scroll(function () {
    if (motionPreference.matches) {
        return;
    }

    var scrollPos = $(this).scrollTop();

    // effect happens only in the header area
    if (scrollPos < 500) {
        var scale = 1 + (scrollPos / 1000); // slowly scales up
        var opacity = 1 - (scrollPos / 400); // fades out

        $siteBranding.css({
            'transform': 'translateY(-50%) scale(' + scale + ')',
            'opacity': opacity >= 0 ? opacity : 0
        });
    }
});

motionPreference.addEventListener('change', function (event) {
    if (event.matches) {
        $siteBranding.css({ transform: '', opacity: '' });
    }
});

// aos
AOS.init();

// hide go up button on mobile
if (window.isMobile()) {
    $('.progress-wrap').css('display', 'none');
}
