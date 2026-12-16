// html elements 

// nav & hamburger
    const hamburger = document.getElementById('hamburger');
    const navigation = document.getElementById('site-navigation');
    const backdrop = document.getElementById('nav-backdrop');
        const setMenuOpen = (open) => {
                    navigation.classList.toggle('is-open', open);
                    backdrop.classList.toggle('is-visible', open);
                    hamburger.setAttribute('aria-expanded', String(open));
                    hamburger.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
            };
            hamburger.addEventListener('click', () => setMenuOpen(hamburger.getAttribute('aria-expanded') !== 'true'));
            backdrop.addEventListener('click', () => setMenuOpen(false));
            navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenuOpen(false)));
            document.addEventListener('keydown', event => {
                    if (event.key === 'Escape') setMenuOpen(false);
            });

// project category filters
    const projectFilters = document.querySelectorAll('.project-filter');
    const projectCards = document.querySelectorAll('.project-card');

    projectFilters.forEach(filter => {
        filter.addEventListener('click', () => {
            const selectedCategory = filter.dataset.filter;

            projectFilters.forEach(button => {
                const isActive = button === filter;
                button.classList.toggle('is-active', isActive);
                button.setAttribute('aria-pressed', String(isActive));
            });

            projectCards.forEach(card => {
                const categories = card.dataset.categories.split(' ');
                card.hidden = selectedCategory !== 'all' && !categories.includes(selectedCategory);
            });
        });
    });

// require the email address to be entered twice the same way
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const emailInput = document.getElementById('contact-email');
        const emailConfirmation = document.getElementById('contact-email-confirm');
        const checkEmailMatch = () => {
            emailConfirmation.setCustomValidity(
                emailConfirmation.value && emailConfirmation.value !== emailInput.value
                    ? 'Please make sure both email addresses match.'
                    : ''
            );
        };

        emailInput.addEventListener('input', checkEmailMatch);
        emailConfirmation.addEventListener('input', checkEmailMatch);
        contactForm.addEventListener('submit', checkEmailMatch);
    }
