describe('Mobile tests', () => {

    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit(Cypress.env('host'))
    });

    it('Section shortcuts should be visible without opening a menu', () => {
        cy.get('#top-menu [data-section-link]').should('have.length', 3).and('be.visible');
        cy.get('#top-menu a[href="#skills"]').click({ scrollBehavior: false });
        cy.location('hash').should('equal', '#skills');
        cy.get('#top-menu [aria-current="location"]').should('have.attr', 'href', '#skills');
        cy.get('#skills').should(($heading) => {
            const heading = $heading[0];
            const rect = heading.getBoundingClientRect();
            const nav = heading.ownerDocument.querySelector('.navigation-top').getBoundingClientRect();
            expect(rect.top).to.be.at.least(nav.bottom);
            expect(rect.bottom).to.be.at.most(heading.ownerDocument.defaultView.innerHeight);
        });
    });

    it('Header and Navigation should not have rounded corners on mobile', () => {
        cy.get('.custom-header').should('have.css', 'border-bottom-left-radius', '0px');
        cy.get('.custom-header').should('have.css', 'border-bottom-right-radius', '0px');
        cy.get('.navigation-top').should('have.css', 'border-bottom-left-radius', '0px');
        cy.get('.navigation-top').should('have.css', 'border-bottom-right-radius', '0px');
    });

    it('Experience details should expand on mobile', () => {
        cy.get('#employment-ubs').should('not.have.attr', 'open');
        cy.get('#employment-ubs summary').scrollIntoView().click();
        cy.get('#employment-ubs').should('have.attr', 'open');
        cy.get('#employment-ubs .employment-div').should('be.visible');
    });

    it('Skills should show the selected project on mobile', () => {
        cy.get('#skills').scrollIntoView();
        cy.get('.skill-choice').should('have.length', 4);
        cy.get('#skill-architecture').should('be.visible');

        cy.get('.skill-choice[aria-controls="skill-genai"]').click({ scrollBehavior: 'center' });
        cy.get('.skill-choice[aria-controls="skill-genai"]').should('have.attr', 'aria-pressed', 'true');
        cy.get('#skill-architecture').should('not.be.visible');
        cy.get('#skill-genai').should('be.visible').and('contain.text', 'UBS');

    });

    it('Navigation should stay sticky and follow the current section on mobile', () => {
        cy.get('#experience').scrollIntoView();
        cy.get('.navigation-top').should('be.visible').should(($nav) => {
            const { top } = $nav[0].getBoundingClientRect();
            expect(top).to.be.closeTo(0, 1);
        });
        cy.get('#top-menu [aria-current="location"]').should('have.attr', 'href', '#experience');
        cy.scrollTo('bottom');
        cy.get('#top-menu [aria-current="location"]').should('have.attr', 'href', '#contact');
    });
});

