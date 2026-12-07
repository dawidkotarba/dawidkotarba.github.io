(function () {
    const choices = document.querySelector('.skill-choices');
    const skills = Array.from(choices.querySelectorAll('.skill-choice'), (button) => ({
        button,
        arc: button.querySelector('.skill-arc'),
        example: document.getElementById(button.getAttribute('aria-controls'))
    }));

    function selectSkill(selected) {
        skills.forEach(({ button, example }) => {
            const active = button === selected;
            button.setAttribute('aria-pressed', String(active));
            example.hidden = !active;
        });
    }

    selectSkill(skills[0].button);
    choices.hidden = false;

    function stopOrbit(arc) {
        arc.getAnimations().forEach((animation) => animation.cancel());
    }

    function spinArc(arc) {
        if (motionPreference.matches) {
            return;
        }

        stopOrbit(arc);
        arc.animate(
            [{ transform: 'rotate(0turn)' }, { transform: 'rotate(1turn)' }],
            { duration: 760, easing: 'cubic-bezier(0.17, 0.72, 0.23, 1)' }
        );
    }

    skills.forEach(({ button, arc }) => {
        let lastPointerType;

        button.addEventListener('pointerenter', (event) => {
            if (event.pointerType === 'mouse' && button.getAttribute('aria-pressed') === 'false') {
                spinArc(arc);
            }
        });

        button.addEventListener('pointerdown', (event) => {
            lastPointerType = event.pointerType;
        });

        button.addEventListener('click', (event) => {
            if (button.getAttribute('aria-pressed') === 'true') {
                return;
            }

            selectSkill(button);
            if (event.detail > 0 && lastPointerType === 'mouse') {
                stopOrbit(arc);
            } else {
                spinArc(arc);
            }
        });
    });

    motionPreference.addEventListener('change', (event) => {
        if (event.matches) {
            skills.forEach(({ arc }) => stopOrbit(arc));
        }
    });

    function openLinkedRole() {
        const role = document.getElementById(window.location.hash.slice(1));
        if (role?.matches('details.employment-card')) {
            role.open = true;
        }
    }

    window.addEventListener('hashchange', openLinkedRole);
    openLinkedRole();
})();
