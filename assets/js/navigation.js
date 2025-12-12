// Navigation highlighting script
document.addEventListener('DOMContentLoaded', function() {
    let currentPage = window.location.pathname.split('/').pop();
    
    // Handle root path or empty path (defaults to index.html)
    if (!currentPage || currentPage === '') {
        currentPage = 'index.html';
    }
    
    const navLinks = document.querySelectorAll('#main-nav .nav-link');
    
    // Map of page files to their corresponding nav link text
    const pageMap = {
        'index.html': 'All',
        'workout-schedule.html': 'Workout Planner',
        'bmi.html': 'BMI Calculator',
        'cal-tracker.html': 'Calorie Tracker',
        'exercise-catalog.html': 'Exercise List',
        'contact.html': 'About'
    };
    
    // Find the current page's nav link and add 'current' class
    navLinks.forEach(link => {
        link.classList.remove('current');
        const linkText = link.textContent.trim();
        
        // Check if this link corresponds to the current page
        if (pageMap[currentPage] === linkText) {
            link.classList.add('current');
        }
    });
});

