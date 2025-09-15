// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initUserDropdown();
    initMobileMenu();
    initFilters();
    initSmoothScrolling();
    initSectionObserver();
});

// User Dropdown Functionality
function initUserDropdown() {
    const dropdownTrigger = document.getElementById('userDropdownTrigger');
    const dropdownMenu = document.getElementById('userDropdown');
    
    if (dropdownTrigger && dropdownMenu) {
        dropdownTrigger.addEventListener('click', function(e) {
            e.stopPropagation();
            dropdownMenu.classList.toggle('show');
        });
        
        // Close dropdown when clicking elsewhere
        document.addEventListener('click', function() {
            dropdownMenu.classList.remove('show');
        });
        
        // Prevent dropdown from closing when clicking inside it
        dropdownMenu.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
}

// Mobile Menu Toggle Functionality
function initMobileMenu() {
    const hamburger = document.getElementById('mobileMenuToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Filter Functionality
function initFilters() {
    const applyFiltersBtn = document.querySelector('.apply-filters');
    
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', function() {
            // Get all filter values
            const location = document.getElementById('location').value;
            const eventTypes = Array.from(document.querySelectorAll('.checkbox-group input:checked'))
                .map(input => input.parentElement.textContent.trim());
            const dateRange = document.getElementById('date-range').value;
            const source = document.getElementById('source').value;
            
            // In a real application, this would send a request to the backend
            console.log('Applying filters:', {
                location,
                eventTypes,
                dateRange,
                source
            });
            
            // Show loading state
            applyFiltersBtn.textContent = 'Applying...';
            applyFiltersBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // Reset button state
                applyFiltersBtn.textContent = 'Apply Filters';
                applyFiltersBtn.disabled = false;
                
                // Show success message (in a real app, this would update the map and data)
                alert('Filters applied successfully!');
            }, 1000);
        });
    }
    
    // Date range picker initialization placeholder
    // In a real application, you would initialize a date picker library here
    const dateRangeInput = document.getElementById('date-range');
    if (dateRangeInput) {
        dateRangeInput.addEventListener('focus', function() {
            console.log('Date range picker would open here');
            // Initialize date picker in a real application
        });
    }
}

// Smooth Scrolling for Anchor Links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Section Observer for Highlighting Active Menu Items
function initSectionObserver() {
    // This would require Intersection Observer API implementation
    // Placeholder for section highlighting functionality
    
    // In a real application, you would:
    // 1. Create an Intersection Observer
    // 2. Observe all sections
    // 3. Update the active navigation item based on the visible section
    console.log('Section observer would be initialized here');
}

// Map Initialization Placeholder
function initMap() {
    // This function would initialize the interactive map
    // In a real application, you would integrate with a mapping library like Leaflet or Google Maps
    
    console.log('Map initialization would happen here');
    
    // Example placeholder for map integration:
    /*
    const map = L.map('map-container').setView([20.5937, 78.9629], 5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);
    
    // Add hazard markers based on real data
    fetchHazardData().then(hazards => {
        hazards.forEach(hazard => {
            L.marker([hazard.lat, hazard.lng])
                .addTo(map)
                .bindPopup(hazard.description);
        });
    });
    */
}

// Data Fetching Placeholders
function fetchHazardData() {
    // This would fetch real hazard data from an API
    return Promise.resolve([
        // Sample data
        { lat: 19.0760, lng: 72.8777, description: 'High waves reported in Mumbai' },
        { lat: 13.0827, lng: 80.2707, description: 'Rip currents in Chennai' }
    ]);
}

function fetchSocialInsights() {
    // This would fetch real social media insights from an API
    return Promise.resolve({
        trendingKeywords: ['#TsunamiWarning', '#HighTides', '#CycloneAlert'],
        recentPosts: [
            { user: '@CoastalObserver', content: 'Unusually high waves at Marina Beach.' }
        ],
        engagementMetrics: { /* chart data */ }
    });
}

// Export functions for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initUserDropdown,
        initMobileMenu,
        initFilters,
        initSmoothScrolling,
        initSectionObserver,
        initMap,
        fetchHazardData,
        fetchSocialInsights
    };
}

