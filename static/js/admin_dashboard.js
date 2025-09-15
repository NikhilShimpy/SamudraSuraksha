// DOM Content Loaded Event
// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initAdminDropdown();
    initAdminMobileMenu();
    initSectionNavigation();
    initTableSorting();
    initTableSelection();
    initFilters();
    initSettingsTabs();
    initAIToolsPanel();
    initRangeSliders();
    initExportFunctions();
    loadDashboardData();

    // Initialize Add Official form
    initAddOfficialForm();
});


// Admin Dropdown Functionality
function initAdminDropdown() {
    const dropdownTrigger = document.getElementById('adminDropdownTrigger');
    const dropdownMenu = document.getElementById('adminDropdown');
    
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
function initAdminMobileMenu() {
    const hamburger = document.getElementById('adminMenuToggle');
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

// Section Navigation
function initSectionNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.admin-section');
    
    // Handle nav item clicks
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            
            // Update active nav item
            navItems.forEach(navItem => navItem.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding section
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === sectionId) {
                    section.classList.add('active');
                }
            });
            
            // Close mobile menu if open
            const hamburger = document.getElementById('adminMenuToggle');
            const navMenu = document.querySelector('.nav-menu');
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Handle URL hash changes
    window.addEventListener('hashchange', function() {
        const hash = window.location.hash.substring(1);
        if (hash) {
            const targetNavItem = document.querySelector(`.nav-item[data-section="${hash}"]`);
            if (targetNavItem) {
                targetNavItem.click();
            }
        }
    });
    
    // Check initial hash
    if (window.location.hash) {
        const initialHash = window.location.hash.substring(1);
        const targetNavItem = document.querySelector(`.nav-item[data-section="${initialHash}"]`);
        if (targetNavItem) {
            targetNavItem.click();
        }
    }
}

// Table Sorting Functionality
function initTableSorting() {
    const sortableHeaders = document.querySelectorAll('th[data-sort]');
    
    sortableHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const table = this.closest('table');
            const columnIndex = Array.from(this.parentNode.children).indexOf(this);
            const sortKey = this.getAttribute('data-sort');
            const isAscending = this.classList.contains('asc');
            
            // Reset all headers
            sortableHeaders.forEach(h => {
                h.classList.remove('asc', 'desc');
            });
            
            // Toggle sort direction
            if (isAscending) {
                this.classList.add('desc');
            } else {
                this.classList.add('asc');
            }
            
            // Sort the table
            sortTable(table, columnIndex, isAscending);
        });
    });
}

function sortTable(table, columnIndex, ascending) {
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    
    rows.sort((a, b) => {
        const aValue = a.cells[columnIndex].textContent.trim();
        const bValue = b.cells[columnIndex].textContent.trim();
        
        // Handle numeric values
        if (!isNaN(aValue) && !isNaN(bValue)) {
            return ascending ? aValue - bValue : bValue - aValue;
        }
        
        // Handle string values
        return ascending ? 
            aValue.localeCompare(bValue) : 
            bValue.localeCompare(aValue);
    });
    
    // Remove existing rows
    while (tbody.firstChild) {
        tbody.removeChild(tbody.firstChild);
    }
    
    // Add sorted rows
    rows.forEach(row => tbody.appendChild(row));
}

// Table Selection Functionality
function initTableSelection() {
    const selectAllCheckbox = document.getElementById('select-all');
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', function() {
            const rowCheckboxes = document.querySelectorAll('.row-select');
            rowCheckboxes.forEach(checkbox => {
                checkbox.checked = this.checked;
            });
        });
    }
}

// Filter Functionality
function initFilters() {
    const applyFiltersButtons = document.querySelectorAll('.apply-filters');
    
    applyFiltersButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Get all filter values from the parent container
            const filterContainer = this.closest('.filters-container');
            if (!filterContainer) return;
            
            const filters = {};
            
            // Get select filters
            const selects = filterContainer.querySelectorAll('select');
            selects.forEach(select => {
                filters[select.id] = select.value;
            });
            
            // Get input filters
            const inputs = filterContainer.querySelectorAll('input[type="text"]');
            inputs.forEach(input => {
                filters[input.id] = input.value;
            });
            
            // In a real application, this would send a request to the backend
            console.log('Applying filters:', filters);
            
            // Show loading state
            const originalText = this.textContent;
            this.textContent = 'Applying...';
            this.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // Reset button state
                this.textContent = originalText;
                this.disabled = false;
                
                // Show success message (in a real app, this would update the table)
                alert('Filters applied successfully!');
            }, 1000);
        });
    });
}

// Settings Tabs Functionality
function initSettingsTabs() {
    const tabHeaders = document.querySelectorAll('.tab-header');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update active tab header
            tabHeaders.forEach(h => h.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding tab content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === tabId) {
                    content.classList.add('active');
                }
            });
        });
    });
}

// AI Tools Panel Functionality
function initAIToolsPanel() {
    const panelHeader = document.querySelector('.ai-tools-header');
    const panelContent = document.querySelector('.ai-tools-content');
    const toggleButton = document.querySelector('.ai-panel-toggle');
    
    if (panelHeader && panelContent && toggleButton) {
        let isExpanded = true;
        
        panelHeader.addEventListener('click', function() {
            isExpanded = !isExpanded;
            updatePanelState();
        });
        
        toggleButton.addEventListener('click', function(e) {
            e.stopPropagation();
            isExpanded = !isExpanded;
            updatePanelState();
        });
        
        function updatePanelState() {
            if (isExpanded) {
                panelContent.style.display = 'grid';
                toggleButton.innerHTML = '<i class="fas fa-chevron-down"></i>';
                document.querySelector('.admin-main').style.paddingBottom = '300px';
            } else {
                panelContent.style.display = 'none';
                toggleButton.innerHTML = '<i class="fas fa-chevron-up"></i>';
                document.querySelector('.admin-main').style.paddingBottom = '2rem';
            }
        }
    }
}

// Range Sliders for Settings
function initRangeSliders() {
    const rangeSliders = document.querySelectorAll('input[type="range"]');
    
    rangeSliders.forEach(slider => {
        const valueDisplay = slider.nextElementSibling;
        if (valueDisplay && valueDisplay.classList.contains('threshold-value')) {
            // Initialize value display
            valueDisplay.textContent = `${slider.value}%`;
            
            // Update value display when slider changes
            slider.addEventListener('input', function() {
                valueDisplay.textContent = `${this.value}%`;
            });
        }
    });
}

// Export Functions
function initExportFunctions() {
    const exportButtons = document.querySelectorAll('.export-btn');
    
    exportButtons.forEach(button => {
        button.addEventListener('click', function() {
            const format = this.textContent.includes('CSV') ? 'CSV' : 'PDF';
            
            // Show loading state
            const originalText = this.textContent;
            this.textContent = 'Exporting...';
            this.disabled = true;
            
            // Simulate export process
            setTimeout(() => {
                // Reset button state
                this.textContent = originalText;
                this.disabled = false;
                
                // Show success message
                alert(`${format} export completed successfully!`);
            }, 1500);
        });
    });
}

// Dashboard Data Loading
function loadDashboardData() {
    // In a real application, this would fetch data from APIs
    console.log('Loading dashboard data...');
    
    // Simulate loading charts
    setTimeout(() => {
        console.log('Dashboard data loaded');
    }, 1000);
}

// new add official 
// Initialize Add Official form
function initAddOfficialForm() {
    const form = document.getElementById('officialForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('officialName').value.trim();
        const email = document.getElementById('officialEmail').value.trim();
        const mobilenumber = document.getElementById('officialMobile').value.trim();
        const address = document.getElementById('officialAddress').value.trim();
        const password = document.getElementById('officialPassword').value.trim();

        if (!name || !email || !mobilenumber || !address || !password) {
            alert('Please fill out all fields.');
            return;
        }

        // Create user in Firebase Authentication
        auth.createUserWithEmailAndPassword(email, password)
            .then((userCredential) => {
                const user = userCredential.user;

                // Send verification email
                user.sendEmailVerification()
                    .then(() => {
                        console.log('Verification email sent to', email);
                    })
                    .catch(error => {
                        console.error('Email verification error:', error.message);
                    });

                // Store user details in Firestore with role "admin"
                return db.collection('users').doc(user.uid).set({
                    uid: user.uid,
                    name: name,
                    mobilenumber: mobilenumber,
                    email: email,
                    role: "admin",
                    address: address,
                    createdAt: firebase.firestore.FieldValue.serverTimestamp()
                });
            })
            .then(() => {
                alert('Official added successfully! They should verify their email before logging in.');
                form.reset();
            })
            .catch(error => {
                console.error('Error adding official:', error.message);
                alert(error.message);
            });
    });
}



// Placeholder for Map Initialization
function initMap() {
    // This would initialize the interactive heatmap
    // In a real application, you would integrate with a mapping library like Leaflet
    console.log('Initializing map...');
}

// Placeholder for Chart Initialization
function initCharts() {
    // This would initialize data visualizations
    // In a real application, you would use a charting library like Chart.js
    console.log('Initializing charts...');
}

// Utility function for API calls
async function fetchData(endpoint, options = {}) {
    try {
        // In a real application, this would make actual API calls
        const response = await fetch(endpoint, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${getAuthToken()}`
            },
            ...options
        });
        
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Error fetching data:', error);
        showNotification('Failed to load data. Please try again.', 'error');
        throw error;
    }
}

// Utility function to get auth token
function getAuthToken() {
    // In a real application, this would retrieve the token from a secure storage
    return localStorage.getItem('authToken');
}

// Utility function to show notifications
function showNotification(message, type = 'info') {
    // In a real application, this would display a toast notification
    console.log(`${type.toUpperCase()}: ${message}`);
}

// Export functions for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initAdminDropdown,
        initAdminMobileMenu,
        initSectionNavigation,
        initTableSorting,
        initTableSelection,
        initFilters,
        initSettingsTabs,
        initAIToolsPanel,
        initRangeSliders,
        initExportFunctions,
        loadDashboardData,
        initMap,
        initCharts,
        fetchData,
        getAuthToken,
        showNotification
    };
}