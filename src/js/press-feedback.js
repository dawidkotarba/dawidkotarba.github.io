document.querySelectorAll('[data-press-feedback]').forEach((control) => {
    const surface = control.closest('[data-press-surface]') ?? control;

    function release() {
        surface.classList.remove('is-pressing');
    }

    control.addEventListener('pointerdown', (event) => {
        if (event.isPrimary && event.button === 0) {
            surface.classList.add('is-pressing');
        }
    });

    ['pointerup', 'pointerleave', 'pointercancel', 'lostpointercapture'].forEach((type) => {
        surface.addEventListener(type, (event) => {
            if (event.isPrimary) {
                release();
            }
        });
    });

    control.addEventListener('keydown', (event) => {
        if (event.key === ' ' || event.key === 'Enter') {
            surface.classList.add('is-pressing');
        }
    });

    control.addEventListener('keyup', (event) => {
        if (event.key === ' ' || event.key === 'Enter') {
            release();
        }
    });

    control.addEventListener('blur', release);
});
