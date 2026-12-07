if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(({ target, isIntersecting }) => {
            if (isIntersecting) {
                target.classList.add('is-revealed');
                observer.unobserve(target);
            }
        });
    });

    document.querySelectorAll('.section-reveal').forEach(section => sectionObserver.observe(section));
}

// hide go up button on mobile
if (window.isMobile()) {
    $('.progress-wrap').css('display', 'none');
}
