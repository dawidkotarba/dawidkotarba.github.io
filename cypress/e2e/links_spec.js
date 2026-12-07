describe('Menu buttons tests', () => {

    beforeEach(() => {
        cy.visit(Cypress.env('host'))
    });

    it('should scroll to the content after clicking the down arrow', () => {
        cy.get('#scroll-down-arrow').should('be.visible').click({ scrollBehavior: false });
        cy.window().should((win) => {
            const nav = win.document.querySelector('.navigation-top').getBoundingClientRect();
            const content = win.document.querySelector('#primary').getBoundingClientRect();
            expect(win.scrollY).to.be.greaterThan(0);
            expect(content.top).to.be.closeTo(nav.bottom, 2);
        });
        cy.get('#scroll-down-arrow').should('not.be.visible');
    });

    for (const section of ['experience', 'skills', 'contact']) {
        it(`should open the ${section} section from the desktop menu`, () => {
            cy.get(`#top-menu a[href="#${section}"]`).click({ scrollBehavior: false });
            cy.location('hash').should('equal', `#${section}`);
            cy.get('#top-menu [aria-current="location"]').should('have.attr', 'href', `#${section}`);
            cy.get(`#${section}`).should(($heading) => {
                const heading = $heading[0];
                const rect = heading.getBoundingClientRect();
                const nav = heading.ownerDocument.querySelector('.navigation-top').getBoundingClientRect();
                expect(rect.top).to.be.at.least(nav.bottom);
                expect(rect.bottom).to.be.at.most(heading.ownerDocument.defaultView.innerHeight);
            });
        });
    }

    it('should select a skill example with the keyboard', () => {
        cy.get('#top-menu a[href="#skills"]').click({ scrollBehavior: false });
        cy.get('.skill-choice[aria-controls="skill-engineering"]').focus();
        cy.press(Cypress.Keyboard.Keys.SPACE);
        cy.get('.skill-choice[aria-controls="skill-engineering"]').should('have.attr', 'aria-pressed', 'true');
        cy.get('#skill-engineering').should('be.visible').and('contain.text', 'Metrosoft');
        cy.get('#skill-architecture').should('not.be.visible');
    });


    it('should not show scroll up button without scrolling down', () => {
        cy.get('.progress-wrap').should('not.be.visible');
        cy.scrollTo(0, 200)
    });

    it('should show scroll up button after scrolling down', () => {
        cy.get('.progress-wrap').should('not.be.visible');
        cy.scrollTo(0, 200);
        cy.get('.progress-wrap', { timeout: 10000 }).should('be.visible');
    });

    it('should load distant section images as they approach the viewport', () => {
        cy.get('.panel-image').last().should('not.have.attr', 'data-loaded');
        cy.get('.panel-image').last().scrollIntoView().should('have.attr', 'data-loaded', 'true');
    });

    it('should return to the top with the keyboard', {
        retries: {
            runMode: 2,
            openMode: 0,
        }
    }, () => {
        // top of the page - button not visible
        cy.get('.progress-wrap').should('not.be.visible');
        // scroll to see button
        cy.scrollTo(0, 500);
        // button appears - give it more time on CI
        cy.get('.progress-wrap', { timeout: 10000 }).should('be.visible');
        cy.get('.progress-wrap').should('have.attr', 'aria-label', 'Back to top').focus();
        cy.press(Cypress.Keyboard.Keys.ENTER);
        cy.window().should(($window) => {
            expect($window.scrollY).to.be.closeTo(0, 5);
        });
        cy.focused().should('have.id', 'page');
        cy.get('.progress-wrap').should('not.be.visible');
    });

    it('Main header should link to the current page', () => {
        cy.location('href').then((currentUrl) => {
            cy.get('#title-link').should('have.prop', 'href', currentUrl);
        });
    });

    it('LinkedIn menu button should navigate to LinkedIn profile', () => {
        cy.get('#link-linkedin')
            .should('have.prop', 'href')
            .and('equal', 'https://www.linkedin.com/in/dawid-kotarba-425306a5')
    });

    it('GitHub menu button should navigate to GitHub page', () => {
        cy.get('#link-github')
            .should('have.prop', 'href')
            .and('equal', 'https://github.com/dawidkotarba')
    });

    it('GitHub repository link should navigate to GitHub pages repo', () => {
        cy.get('#link-github-credits')
            .should('have.prop', 'href')
            .and('equal', 'https://github.com/dawidkotarba/dawidkotarba.github.io')
    });

    it('should show UBS experience card', () => {
        cy.get('#employment-ubs').scrollIntoView().should('be.visible');
        cy.get('#employment-ubs').should('have.class', 'border-blue');
        cy.get('#employment-ubs .employer').should('contain', 'UBS');
    });

    it('should show Dawid Kotarba Software experience card', () => {
        cy.get('#employment-dks').scrollIntoView().should('be.visible');
        cy.get('#employment-dks').should('have.class', 'border-green');
        cy.get('#employment-dks .employer').should('contain', 'Dawid Kotarba Software');
    });

    it('should show Metrosoft experience card', () => {
        cy.get('#employment-metrosoft').scrollIntoView().should('be.visible');
        cy.get('#employment-metrosoft').should('have.class', 'border-yellow');
        cy.get('#employment-metrosoft .employer').should('contain', 'Metrosoft');
    });

    it('should show EPAM experience card with indigo border', () => {
        cy.get('#employment-epam').scrollIntoView().should('be.visible');
        cy.get('#employment-epam').should('have.class', 'border-indigo');
        cy.get('#employment-epam .employer').should('contain', 'EPAM Systems');
    });

    it('Header and Navigation should have rounded corners on desktop', () => {
        cy.viewport(1200, 800);
        cy.get('.custom-header').should('have.css', 'border-bottom-left-radius').and('not.eq', '0px');
        cy.scrollTo(0, 1000); // Navigation becomes fixed
        cy.get('.navigation-top').should('have.class', 'site-navigation-fixed');
        cy.get('.navigation-top').should('have.css', 'border-bottom-left-radius').and('not.eq', '0px');
    });

    it('Experience details should expand with the keyboard on desktop', () => {
        cy.viewport(1200, 800);
        cy.get('#employment-ubs').should('not.have.attr', 'open');
        cy.get('#employment-ubs summary').then(([summary]) => {
            summary.scrollIntoView({ block: 'center' });
            summary.focus({ preventScroll: true });
        });
        cy.focused().should('match', '#employment-ubs summary');
        cy.press(Cypress.Keyboard.Keys.SPACE);
        cy.get('#employment-ubs').should('have.attr', 'open');
        cy.get('#employment-ubs .employment-div').should('be.visible');
    });

    it('Navigation should be sticky on desktop', () => {
        cy.viewport(1200, 800);
        cy.scrollTo(0, 800);
        cy.get('.navigation-top').should('have.class', 'site-navigation-fixed');
        cy.get('.navigation-top').should('be.visible');
        cy.get('.navigation-top').then(($nav) => {
            const rect = $nav[0].getBoundingClientRect();
            expect(rect.top).to.be.at.most(1);
        });
    });
});

describe('Footer buttons/links tests', () => {

    beforeEach(() => {
        cy.visit(Cypress.env('host'))
    });

    it('LinkedIn button should navigate to LinkedIn profile', () => {
        cy.get('#contact-linkedin')
            .should('contain.text', 'Message me on LinkedIn')
            .should('have.prop', 'href')
            .and('equal', 'https://www.linkedin.com/in/dawid-kotarba-425306a5')
    });

    it('Github button should navigate to GitHub profile', () => {
        cy.get('#contact-github')
            .should('have.prop', 'href')
            .and('equal', 'https://github.com/dawidkotarba')
    });

    it('GitHub repository link should navigate to GitHub pages repo', () => {
        cy.get('#link-github-credits')
            .should('have.prop', 'href')
            .and('equal', 'https://github.com/dawidkotarba/dawidkotarba.github.io')
    });
});
