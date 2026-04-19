/* script.js */

document.addEventListener('DOMContentLoaded', () => {
    /* --- 1. Smooth Scrolling for Navigation Links --- */
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;

            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Determine offset for fixed header
                const headerOffset = 80; 
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* --- 2. Modal interactions --- */
    const modal = document.getElementById('contactModal');
    const letsTalkBtn = document.getElementById('lets-talk-btn');
    const closeBtn = document.getElementById('closeModal');
    const contactForm = document.getElementById('contactForm');

    // Open Contact Modal
    letsTalkBtn.addEventListener('click', () => {
        modal.style.display = 'block';
        // Small timeout needed for CSS transition to trigger after display: block
        setTimeout(() => {
            modal.classList.add('show');
        }, 10);
    });

    // Close Contact Modal
    const closeModal = () => {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300); // Wait for transition out
    };

    closeBtn.addEventListener('click', closeModal);

    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });

    /* --- 3. Form Submission Handling (localStorage) --- */
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get Form Data
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        // Object representing the submission
        const formData = {
            id: Date.now(),
            name,
            email,
            message,
            date: new Date().toLocaleString()
        };

        // Fetch existing entries from localStorage or initialize empty array
        const existingData = JSON.parse(localStorage.getItem('portfolioMessages')) || [];
        
        // Save new entry
        existingData.push(formData);
        localStorage.setItem('portfolioMessages', JSON.stringify(existingData));

        // Let user know request was successful
        alert(`Message Sent! Thanks for reaching out, ${name}.`);

        // Reset form and close modal
        contactForm.reset();
        closeModal();
    });
});
