document.addEventListener("DOMContentLoaded", () => {
    // Select elements
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    // Toggle Menu Function
    if(menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            // Toggle the transform class
            mobileMenu.classList.toggle('translate-x-full');
            
            const icon = menuBtn.querySelector('i');
            
            // Change Icon and Body Scroll
            if (mobileMenu.classList.contains('translate-x-full')) {
                // Menu Closed
                icon.classList.replace('ph-x', 'ph-list');
                document.body.style.overflow = "auto";
            } else {
                // Menu Open
                icon.classList.replace('ph-list', 'ph-x');
                document.body.style.overflow = "hidden"; // Lock scroll
            }
        });

        // Close menu when a link is clicked
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('translate-x-full');
                menuBtn.querySelector('i').classList.replace('ph-x', 'ph-list');
                document.body.style.overflow = "auto";
            });
        });
    }
});