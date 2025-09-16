// Firebase configuration - Replace with your actual config
const firebaseConfig = {
  apiKey: "AIzaSyAkIp1wIdz7LTa5rZ2YJfoKcxTtUEflyhI",
  authDomain: "samudra-suraksha-477cf.firebaseapp.com",
  projectId: "samudra-suraksha-477cf",
  storageBucket: "samudra-suraksha-477cf.firebasestorage.app",
  messagingSenderId: "538135967467",
  appId: "1:538135967467:web:938ca314bf21e10acd70ae"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();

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
    
    // Initialize Firebase data loading
    initFirebaseData();
    
    // Initialize Add Official form
    initAddOfficialForm();
});

// Initialize Firebase data loading
function initFirebaseData() {
    // Load dashboard data
    loadDashboardData();
    
    // Set up real-time listeners
    setupRealtimeListeners();
}

// Load Dashboard Data
function loadDashboardData() {
    fetchReportsCount();
    fetchUsersCount();
    fetchVerifiedAlertsCount();
    fetchActiveHotspotsCount();
    updateReportsTable();
    updateOfficialsTable();
}

// Setup real-time listeners
function setupRealtimeListeners() {
    // Listen for new reports
    db.collection("reports")
        .orderBy("timestamp", "desc")
        .limit(10)
        .onSnapshot((snapshot) => {
            snapshot.docChanges().forEach((change) => {
                if (change.type === "added") {
                    console.log("New report: ", change.doc.data());
                    // Update UI accordingly
                    updateReportsTable();
                    fetchReportsCount();
                    fetchVerifiedAlertsCount();
                    fetchActiveHotspotsCount();
                }
                if (change.type === "modified") {
                    console.log("Modified report: ", change.doc.data());
                    // Update UI accordingly
                    updateReportsTable();
                    fetchReportsCount();
                    fetchVerifiedAlertsCount();
                    fetchActiveHotspotsCount();
                }
                if (change.type === "removed") {
                    console.log("Removed report: ", change.doc.data());
                    // Update UI accordingly
                    updateReportsTable();
                    fetchReportsCount();
                    fetchVerifiedAlertsCount();
                    fetchActiveHotspotsCount();
                }
            });
        });
    
    // Listen for new users
    db.collection("users")
        .where("role", "in", ["admin", "official"])
        .onSnapshot((snapshot) => {
            snapshot.docChanges().forEach((change) => {
                if (change.type === "added" || change.type === "removed") {
                    fetchUsersCount();
                    updateOfficialsTable();
                }
            });
        });
}

// Fetch Reports Count
async function fetchReportsCount() {
    try {
        const snapshot = await db.collection("reports").get();
        const count = snapshot.size;
        document.getElementById("total-reports").textContent = count.toLocaleString();
        
        // Calculate trend (this week vs last week)
        const trend = await calculateReportsTrend();
        updateTrendElement("reports-trend", trend);
    } catch (error) {
        console.error("Error fetching reports count: ", error);
        document.getElementById("total-reports").textContent = "Error";
        document.getElementById("reports-trend").textContent = "Error loading data";
    }
}

// Fetch Users Count
async function fetchUsersCount() {
    try {
        const snapshot = await db.collection("users").get();
        const count = snapshot.size;
        document.getElementById("total-users").textContent = count.toLocaleString();
        
        // Calculate trend
        const trend = await calculateUsersTrend();
        updateTrendElement("users-trend", trend);
    } catch (error) {
        console.error("Error fetching users count: ", error);
        document.getElementById("total-users").textContent = "Error";
        document.getElementById("users-trend").textContent = "Error loading data";
    }
}

// Fetch Verified Alerts Count
async function fetchVerifiedAlertsCount() {
    try {
        // Assuming you have a field to identify verified reports
        const snapshot = await db.collection("reports")
            .where("status", "==", "verified")
            .get();
        
        const count = snapshot.size;
        document.getElementById("verified-alerts").textContent = count.toLocaleString();
        
        // Calculate trend
        const trend = await calculateVerifiedTrend();
        updateTrendElement("verified-trend", trend);
    } catch (error) {
        console.error("Error fetching verified alerts count: ", error);
        document.getElementById("verified-alerts").textContent = "Error";
        document.getElementById("verified-trend").textContent = "Error loading data";
    }
}

// Fetch Active Hotspots Count
async function fetchActiveHotspotsCount() {
    try {
        // Assuming you have a field to identify active hotspots
        const snapshot = await db.collection("reports")
            .where("isActive", "==", true)
            .get();
        
        const count = snapshot.size;
        document.getElementById("active-hotspots").textContent = count.toLocaleString();
        
        // Calculate trend
        const trend = await calculateHotspotsTrend();
        updateTrendElement("hotspots-trend", trend);
    } catch (error) {
        console.error("Error fetching active hotspots count: ", error);
        document.getElementById("active-hotspots").textContent = "Error";
        document.getElementById("hotspots-trend").textContent = "Error loading data";
    }
}

// Update trend element with appropriate styling
function updateTrendElement(elementId, trend) {
    const element = document.getElementById(elementId);
    element.innerHTML = '';
    
    if (trend.value > 0) {
        element.className = 'stat-trend up';
        element.innerHTML = `<i class="fas fa-arrow-up"></i> ${Math.abs(trend.value)}% ${trend.period}`;
    } else if (trend.value < 0) {
        element.className = 'stat-trend down';
        element.innerHTML = `<i class="fas fa-arrow-down"></i> ${Math.abs(trend.value)}% ${trend.period}`;
    } else {
        element.className = 'stat-trend neutral';
        element.innerHTML = `<i class="fas fa-minus"></i> No change ${trend.period}`;
    }
}

// Calculate Reports Trend (example implementation)
async function calculateReportsTrend() {
    // This is a simplified example - you would need to implement actual trend calculation
    // based on your data and time periods
    return {
        value: 12,
        period: "this week"
    };
}

// Calculate Users Trend
async function calculateUsersTrend() {
    // Implement actual trend calculation
    return {
        value: 8,
        period: "this week"
    };
}

// Calculate Verified Trend
async function calculateVerifiedTrend() {
    // Implement actual trend calculation
    return {
        value: -5,
        period: "this week"
    };
}

// Calculate Hotspots Trend
async function calculateHotspotsTrend() {
    // Implement actual trend calculation
    return {
        value: 0,
        period: "this week"
    };
}

// Update Reports Table
async function updateReportsTable() {
    try {
        const tbody = document.getElementById("reports-table-body");
        if (!tbody) return;
        
        tbody.innerHTML = '<tr><td colspan="9" class="loading-row">Loading reports...</td></tr>';
        
        const snapshot = await db.collection("reports")
            .orderBy("timestamp", "desc")
            .limit(50)
            .get();
        
        if (snapshot.empty) {
            tbody.innerHTML = '<tr><td colspan="9" class="no-data">No reports found</td></tr>';
            return;
        }
        
        tbody.innerHTML = '';
        
        // Fetch user details for each report
        const reportsWithUsers = await Promise.all(
            snapshot.docs.map(async (doc) => {
                const report = doc.data();
                let userData = { name: "Unknown User" };
                
                try {
                    if (report.user_id) {
                        const userDoc = await db.collection("users").doc(report.user_id).get();
                        if (userDoc.exists) {
                            userData = userDoc.data();
                        }
                    }
                } catch (error) {
                    console.error("Error fetching user data: ", error);
                }
                
                return {
                    id: doc.id,
                    ...report,
                    user: userData
                };
            })
        );
        
        // Populate the table
        reportsWithUsers.forEach((report) => {
            const row = document.createElement('tr');
            
            // Format the date
            const reportDate = report.timestamp ? new Date(report.timestamp.toDate()).toLocaleString() : 'Unknown date';
            
            // Determine status class and text
            let statusClass = "pending";
            let statusText = "Pending";
            
            if (report.status === "verified") {
                statusClass = "verified";
                statusText = "Verified";
            } else if (report.status === "rejected") {
                statusClass = "rejected";
                statusText = "Rejected";
            } else if (report.status === "under_review") {
                statusClass = "review";
                statusText = "Under Review";
            }
            
            // Determine score class
            let scoreClass = "medium";
            if (report.severity_score >= 80) scoreClass = "high";
            if (report.severity_score < 50) scoreClass = "low";
            
            row.innerHTML = `
                <td><input type="checkbox" class="row-select"></td>
                <td>${report.id.substring(0, 8)}</td>
                <td>${report.user.name || "Unknown User"}</td>
                <td>${report.city || ''}, ${report.state || ''}</td>
                <td>${report.disaster_type || 'Unknown'}</td>
                <td>${reportDate}</td>
                <td><span class="score ${scoreClass}">${report.severity_score || 0}%</span></td>
                <td><span class="status ${statusClass}">${statusText}</span></td>
                <td>
                    <button class="action-btn view" data-id="${report.id}"><i class="fas fa-eye"></i></button>
                    <button class="action-btn edit" data-id="${report.id}"><i class="fas fa-edit"></i></button>
                    <button class="action-btn delete" data-id="${report.id}"><i class="fas fa-trash"></i></button>
                </td>
            `;
            
            tbody.appendChild(row);
        });
        
        // Add event listeners to action buttons
        addReportActionListeners();
        
    } catch (error) {
        console.error("Error updating reports table: ", error);
        const tbody = document.getElementById("reports-table-body");
        if (tbody) {
            tbody.innerHTML = '<tr><td colspan="9" class="error-row">Error loading reports</td></tr>';
        }
    }
}

// Add event listeners to report action buttons
function addReportActionListeners() {
    // View button
    document.querySelectorAll('.action-btn.view').forEach(button => {
        button.addEventListener('click', function() {
            const reportId = this.getAttribute('data-id');
            viewReport(reportId);
        });
    });
    
    // Edit button
    document.querySelectorAll('.action-btn.edit').forEach(button => {
        button.addEventListener('click', function() {
            const reportId = this.getAttribute('data-id');
            editReport(reportId);
        });
    });
    
    // Delete button
    document.querySelectorAll('.action-btn.delete').forEach(button => {
        button.addEventListener('click', function() {
            const reportId = this.getAttribute('data-id');
            deleteReport(reportId);
        });
    });
}

// View Report Details
function viewReport(reportId) {
    // Implement view report functionality
    console.log("View report: ", reportId);
    // You might open a modal with report details
}

// Edit Report
function editReport(reportId) {
    // Implement edit report functionality
    console.log("Edit report: ", reportId);
}

// Delete Report
async function deleteReport(reportId) {
    if (confirm("Are you sure you want to delete this report?")) {
        try {
            await db.collection("reports").doc(reportId).delete();
            console.log("Report deleted successfully");
            // The real-time listener will update the table automatically
        } catch (error) {
            console.error("Error deleting report: ", error);
            alert("Error deleting report: " + error.message);
        }
    }
}

// Initialize Add Official Form (updated for Firebase)
function initAddOfficialForm() {
    const form = document.getElementById('officialForm');
    if (!form) return;

    form.addEventListener('submit', async function(e) {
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

        try {
            // Create user in Firebase Authentication
            const userCredential = await auth.createUserWithEmailAndPassword(email, password);
            const user = userCredential.user;

            // Send verification email
            await user.sendEmailVerification();
            console.log('Verification email sent to', email);

            // Store user details in Firestore with role "admin"
            await db.collection('users').doc(user.uid).set({
                uid: user.uid,
                name: name,
                mobilenumber: mobilenumber,
                email: email,
                role: "admin",
                address: address,
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });

            alert('Official added successfully! They should verify their email before logging in.');
            form.reset();
            updateOfficialsTable();
        } catch (error) {
            console.error('Error adding official:', error.message);
            alert(error.message);
        }
    });
}

// Update Officials Table
async function updateOfficialsTable() {
    try {
        const snapshot = await db.collection("users")
            .where("role", "in", ["admin", "official"])
            .get();
            
        const tableBody = document.querySelector('#official-table tbody');
        if (!tableBody) return;
        
        tableBody.innerHTML = '';
        
        snapshot.forEach(doc => {
            const official = doc.data();
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${official.name || 'N/A'}</td>
                <td>${official.email || 'N/A'}</td>
                <td>${official.mobilenumber || 'N/A'}</td>
                <td>${official.address || 'N/A'}</td>
                <td>${official.role || 'Official'}</td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error("Error updating officials table: ", error);
    }
}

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
                    
                    // Load section-specific data
                    if (sectionId === 'reports-management') {
                        updateReportsTable();
                    } else if (sectionId === 'officials-management') {
                        updateOfficialsTable();
                    } else if (sectionId === 'dashboard') {
                        loadDashboardData();
                    }
                }
            });
            
            // Close mobile menu if open
            const hamburger = document.getElementById('adminMenuToggle');
            const navMenu = document.querySelector('.nav-menu');
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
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
            const adminMain = document.querySelector('.admin-main');
            if (isExpanded) {
                panelContent.style.display = 'grid';
                toggleButton.innerHTML = '<i class="fas fa-chevron-down"></i>';
                if (adminMain) adminMain.style.paddingBottom = '300px';
            } else {
                panelContent.style.display = 'none';
                toggleButton.innerHTML = '<i class="fas fa-chevron-up"></i>';
                if (adminMain) adminMain.style.paddingBottom = '2rem';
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