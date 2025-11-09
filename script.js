// 1. Get all the accordion headers.
const accordionHeaders = document.querySelectorAll('.accordion-header');

// 2. Add a click event listener to each header.
accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        // Find the parent accordion-item element.
        const accordionItem = header.parentElement;

        // Toggle the 'active' class on the accordion-item.
        // This will trigger the CSS to show/hide the content and change the icon.
        accordionItem.classList.toggle('active');

        /*
        // Optional: Close other accordions when one is opened.
        // If you uncomment this code, only one item can be open at a time.
        
        const currentlyActive = document.querySelector('.accordion-item.active');
        if (currentlyActive && currentlyActive !== accordionItem) {
            currentlyActive.classList.remove('active');
        }
        accordionItem.classList.toggle('active');
        */
    });
});