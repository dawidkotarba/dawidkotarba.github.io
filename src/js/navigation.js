(function () {
    const menu = document.getElementById('top-menu');
    const navigation = menu.closest('.navigation-top');
    const sections = Array.from(menu.querySelectorAll('[data-section-link]'), (link) => ({
        link,
        heading: document.getElementById(link.hash.slice(1))
    }));
    const lastSection = sections[sections.length - 1];
    let currentLink;
    let pendingFrame;

    function updateCurrentSection() {
        pendingFrame = undefined;
        // Match the fragment offset and allow Contact to be selected at the end of the page.
        const readingLine = navigation.getBoundingClientRect().bottom + 32;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        let currentSection;

        if (maxScroll > 0 && window.scrollY >= maxScroll - 2) {
            currentSection = lastSection;
        } else {
            for (const section of sections) {
                if (section.heading.getBoundingClientRect().top > readingLine) {
                    break;
                }
                currentSection = section;
            }
        }

        const nextLink = currentSection?.link;
        if (nextLink !== currentLink) {
            currentLink?.removeAttribute('aria-current');
            nextLink?.setAttribute('aria-current', 'location');
            currentLink = nextLink;
        }

        if (currentLink) {
            const linkRect = currentLink.getBoundingClientRect();
            const menuRect = menu.getBoundingClientRect();
            menu.style.setProperty('--section-indicator-left', `${linkRect.left - menuRect.left + linkRect.width * 0.12}px`);
            menu.style.setProperty('--section-indicator-width', `${linkRect.width * 0.76}px`);
        } else {
            menu.style.removeProperty('--section-indicator-width');
        }
    }

    function scheduleUpdate() {
        if (pendingFrame === undefined) {
            pendingFrame = requestAnimationFrame(updateCurrentSection);
        }
    }

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('pageshow', scheduleUpdate);
    if ('ResizeObserver' in window) {
        const observer = new ResizeObserver(scheduleUpdate);
        observer.observe(menu);
        observer.observe(document.getElementById('page'));
    }
    scheduleUpdate();
})();
