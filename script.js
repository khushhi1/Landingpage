document.addEventListener('DOMContentLoaded', () => {

    const header = document.getElementById('main-header');

    // Add 'scrolled' class to header on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

});

document.addEventListener('DOMContentLoaded', () => {
    // ... (Your existing code)

    const searchIcon = document.getElementById('searchIcon');
    const searchInput = document.getElementById('searchInput');
    const productCards = document.querySelectorAll('.product-card');

    // Add a click event listener to the search icon
    searchIcon.addEventListener('click', (event) => {
        // Prevent the default link behavior
        event.preventDefault();
        // Toggle the 'hidden' class to show/hide the search input
        searchInput.classList.toggle('hidden');
        // Optional: Focus on the input field when it becomes visible
        if (!searchInput.classList.contains('hidden')) {
            searchInput.focus();
        }
    });

    // Add an event listener to the search input for the 'keyup' event
    searchInput.addEventListener('keyup', (event) => {
        const searchQuery = event.target.value.toLowerCase();
        
        productCards.forEach(card => {
            const productName = card.querySelector('h3').textContent.toLowerCase();

            if (productName.includes(searchQuery)) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    });
});