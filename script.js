// EduSpark JavaScript - Learning Management System
// Author: College Intern Project
// Description: Complete frontend functionality for the learning platform

// ==================== DATA MANAGEMENT ====================

// Course data - normally would come from an API
const coursesData = [
    {
        id: 1,
        title: "Frontend with HTML/CSS",
        instructor: "Ayush",
        price: 999,
        description: "Learn the fundamentals of web development with HTML5 and CSS3. Build responsive websites from scratch.",
        category: "frontend",
        duration: "8 weeks",
        level: "Beginner",
        students: 1250,
        rating: 4.8,
        features: [
            "HTML5 semantics and structure",
            "CSS3 styling and animations",
            "Responsive design principles",
            "Flexbox and Grid layouts",
            "Project-based learning"
        ],
        enrolled: false
    },
    {
        id: 2,
        title: "Data Structures in JS",
        instructor: "Sahil",
        price: 1499,
        description: "Master data structures and algorithms using JavaScript. Essential for technical interviews.",
        category: "programming",
        duration: "12 weeks",
        level: "Intermediate",
        students: 890,
        rating: 4.9,
        features: [
            "Arrays, Objects, and Functions",
            "Linked Lists and Trees",
            "Sorting and Searching Algorithms",
            "Time and Space Complexity",
            "Interview preparation"
        ],
        enrolled: true
    },
    {
        id: 3,
        title: "React.js Fundamentals",
        instructor: "Raj",
        price: 1999,
        description: "Build dynamic user interfaces with React.js. Learn components, hooks, and state management.",
        category: "frontend",
        duration: "10 weeks",
        level: "Intermediate",
        students: 2100,
        rating: 4.7,
        features: [
            "Component-based architecture",
            "React Hooks and State",
            "Event handling and forms",
            "API integration",
            "Real-world projects"
        ],
        enrolled: true
    },
    {
        id: 4,
        title: "Node.js Backend Development",
        instructor: "Anish",
        price: 1799,
        description: "Server-side development with Node.js and Express. Build RESTful APIs and work with databases.",
        category: "backend",
        duration: "14 weeks",
        level: "Intermediate",
        students: 756,
        rating: 4.6,
        features: [
            "Express.js framework",
            "Database integration",
            "Authentication and authorization",
            "RESTful API design",
            "Deployment strategies"
        ],
        enrolled: false
    },
    {
        id: 5,
        title: "JavaScript Mastery",
        instructor: "Arjun",
        price: 1299,
        description: "Deep dive into JavaScript concepts. From basics to advanced topics like closures and async programming.",
        category: "programming",
        duration: "16 weeks",
        level: "All Levels",
        students: 1890,
        rating: 4.8,
        features: [
            "ES6+ features and syntax",
            "Asynchronous programming",
            "Object-oriented programming",
            "Functional programming concepts",
            "Modern JavaScript patterns"
        ],
        enrolled: true
    },
    {
        id: 6,
        title: "UI/UX Design Fundamentals",
        instructor: "Biplab",
        price: 1599,
        description: "Learn user interface and user experience design principles. Create beautiful and functional designs.",
        category: "design",
        duration: "6 weeks",
        level: "Beginner",
        students: 1150,
        rating: 4.5,
        features: [
            "Design thinking process",
            "User research methods",
            "Wireframing and prototyping",
            "Color theory and typography",
            "Design tools and software"
        ],
        enrolled: false
    },
    {
        id: 7,
        title: "Python for Beginners",
        instructor: "Ayush",
        price: 899,
        description: "Start your programming journey with Python. Perfect for beginners with no coding experience.",
        category: "programming",
        duration: "8 weeks",
        level: "Beginner",
        students: 2350,
        rating: 4.7,
        features: [
            "Python syntax and basics",
            "Data types and structures",
            "Control flow and functions",
            "File handling and modules",
            "Practical projects"
        ],
        enrolled: false
    },
    {
        id: 8,
        title: "Database Design with SQL",
        instructor: "Raj",
        price: 1199,
        description: "Master database design and SQL queries. Work with relational databases effectively.",
        category: "backend",
        duration: "6 weeks",
        level: "Intermediate",
        students: 680,
        rating: 4.6,
        features: [
            "Database design principles",
            "SQL queries and joins",
            "Data normalization",
            "Stored procedures",
            "Performance optimization"
        ],
        enrolled: false
    }
];

// User authentication state
let currentUser = null;
let isLoggedIn = false;

// Theme management
let currentTheme = localStorage.getItem('theme') || 'light';

// ==================== UTILITY FUNCTIONS ====================

// Format currency for Indian Rupees
function formatCurrency(amount) {
    return `₹${amount.toLocaleString('en-IN')}`;
}

// Format number with commas
function formatNumber(num) {
    return num.toLocaleString('en-IN');
}

// Show notification
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Validate email format
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate phone number (Indian format)
function validatePhone(phone) {
    const phoneRegex = /^[+]?[0-9]{10,14}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==================== THEME MANAGEMENT ====================

function initializeTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeToggleIcon();
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeToggleIcon();
}

function updateThemeToggleIcon() {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.textContent = currentTheme === 'light' ? '🌙' : '☀️';
    }
}

// ==================== NAVIGATION MANAGEMENT ====================

function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    updateNavigationState();
}

function updateNavigationState() {
    const loginLink = document.getElementById('loginLink');
    const logoutBtn = document.getElementById('logoutBtn');
    const dashboardLink = document.getElementById('dashboardLink');
    
    if (isLoggedIn) {
        if (loginLink) loginLink.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'inline-block';
        if (dashboardLink) dashboardLink.style.display = 'inline-block';
    } else {
        if (loginLink) loginLink.style.display = 'inline-block';
        if (logoutBtn) logoutBtn.style.display = 'none';
        if (dashboardLink) dashboardLink.style.display = 'none';
    }
}

// ==================== COURSE MANAGEMENT ====================

function renderCourses(courses, containerId, limit = null) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const coursesToRender = limit ? courses.slice(0, limit) : courses;
    
    container.innerHTML = coursesToRender.map(course => `
        <div class="course-card" data-course-id="${course.id}" data-category="${course.category}">
            <h3>${course.title}</h3>
            <p class="instructor">Instructor: ${course.instructor}</p>
            <div class="price">${formatCurrency(course.price)}</div>
            <p class="description">${course.description}</p>
            <div class="course-meta">
                <span>⭐ ${course.rating} (${formatNumber(course.students)} students)</span>
                <span>${course.duration} • ${course.level}</span>
            </div>
        </div>
    `).join('');
    
    // Add click event listeners to course cards
    container.querySelectorAll('.course-card').forEach(card => {
        card.addEventListener('click', () => {
            const courseId = parseInt(card.dataset.courseId);
            showCourseModal(courseId);
        });
    });
}

function renderEnrolledCourses() {
    const container = document.getElementById('enrolledCourses');
    if (!container) return;
    
    const enrolledCourses = coursesData.filter(course => course.enrolled);
    
    if (enrolledCourses.length === 0) {
        container.innerHTML = `
            <div class="no-courses">
                <p>You haven't enrolled in any courses yet.</p>
                <a href="courses.html" class="btn btn-primary">Browse Courses</a>
            </div>
        `;
        return;
    }
    
    container.innerHTML = enrolledCourses.map(course => {
        const progress = Math.floor(Math.random() * 100); // Simulate progress
        return `
            <div class="enrolled-course-card">
                <h3>${course.title}</h3>
                <p class="instructor">by ${course.instructor}</p>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress}%"></div>
                </div>
                <p class="progress-text">${progress}% Complete</p>
                <a href="#" class="btn btn-primary">Continue Learning</a>
            </div>
        `;
    }).join('');
}

function renderRecommendedCourses() {
    const container = document.getElementById('recommendedCourses');
    if (!container) return;
    
    const unenrolledCourses = coursesData.filter(course => !course.enrolled);
    const recommended = unenrolledCourses.slice(0, 3);
    
    container.innerHTML = recommended.map(course => `
        <div class="course-card" data-course-id="${course.id}">
            <h3>${course.title}</h3>
            <p class="instructor">by ${course.instructor}</p>
            <div class="price">${formatCurrency(course.price)}</div>
            <div class="course-meta">
                <span>⭐ ${course.rating}</span>
                <span>${course.level}</span>
            </div>
        </div>
    `).join('');
    
    // Add click event listeners
    container.querySelectorAll('.course-card').forEach(card => {
        card.addEventListener('click', () => {
            const courseId = parseInt(card.dataset.courseId);
            showCourseModal(courseId);
        });
    });
}

function showCourseModal(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;
    
    const modal = document.getElementById('courseModal');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalBody) return;
    
    modalBody.innerHTML = `
        <h2>${course.title}</h2>
        <p class="instructor">Instructor: ${course.instructor}</p>
        <div class="price">${formatCurrency(course.price)}</div>
        <p class="description">${course.description}</p>
        
        <div class="course-details">
            <h3>What you'll learn:</h3>
            <ul>
                ${course.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
        </div>
        
        <div class="course-meta">
            <p><strong>Duration:</strong> ${course.duration}</p>
            <p><strong>Level:</strong> ${course.level}</p>
            <p><strong>Students:</strong> ${formatNumber(course.students)}</p>
            <p><strong>Rating:</strong> ⭐ ${course.rating}/5</p>
        </div>
        
        ${course.enrolled ? 
            '<button class="btn btn-primary">Continue Learning</button>' :
            (isLoggedIn ? 
                `<button class="btn btn-primary" onclick="enrollInCourse(${course.id})">Enroll Now</button>` :
                '<p><a href="login.html" class="btn btn-primary">Login to Enroll</a></p>'
            )
        }
    `;
    
    modal.style.display = 'block';
}

function enrollInCourse(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (course) {
        course.enrolled = true;
        showNotification(`Successfully enrolled in ${course.title}!`);
        
        // Close modal
        const modal = document.getElementById('courseModal');
        if (modal) modal.style.display = 'none';
        
        // Update dashboard if on dashboard page
        if (window.location.pathname.includes('dashboard.html')) {
            renderEnrolledCourses();
            renderRecommendedCourses();
            updateDashboardStats();
        }
    }
}

// ==================== COURSE FILTERING AND SEARCH ====================

function initializeCourseFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('courseSearch');
    
    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter courses
            const category = button.dataset.filter;
            filterCourses(category, searchInput ? searchInput.value : '');
        });
    });
    
    // Search functionality
    if (searchInput) {
        const debouncedSearch = debounce((searchTerm) => {
            const activeFilter = document.querySelector('.filter-btn.active');
            const category = activeFilter ? activeFilter.dataset.filter : 'all';
            filterCourses(category, searchTerm);
        }, 300);
        
        searchInput.addEventListener('input', (e) => {
            debouncedSearch(e.target.value);
        });
    }
}

function filterCourses(category, searchTerm) {
    let filteredCourses = coursesData;
    
    // Filter by category
    if (category !== 'all') {
        filteredCourses = filteredCourses.filter(course => 
            course.category === category
        );
    }
    
    // Filter by search term
    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filteredCourses = filteredCourses.filter(course =>
            course.title.toLowerCase().includes(term) ||
            course.instructor.toLowerCase().includes(term) ||
            course.description.toLowerCase().includes(term)
        );
    }
    
    renderCourses(filteredCourses, 'coursesGrid');
    
    // Show no results message if needed
    const container = document.getElementById('coursesGrid');
    if (container && filteredCourses.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 2rem;">
                <h3>No courses found</h3>
                <p>Try adjusting your search or filter criteria.</p>
            </div>
        `;
    }
}

// ==================== AUTHENTICATION ====================

function initializeAuth() {
    // Check if user is logged in
    const userData = localStorage.getItem('currentUser');
    if (userData) {
        currentUser = JSON.parse(userData);
        isLoggedIn = true;
        updateNavigationState();
    }
    
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Signup form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    // Show signup/login toggle
    const showSignup = document.getElementById('showSignup');
    const showLogin = document.getElementById('showLogin');
    const signupCard = document.getElementById('signupCard');
    const loginCard = document.querySelector('.auth-card:not(#signupCard)');
    
    if (showSignup && showLogin && signupCard && loginCard) {
        showSignup.addEventListener('click', (e) => {
            e.preventDefault();
            loginCard.style.display = 'none';
            signupCard.style.display = 'block';
        });
        
        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            signupCard.style.display = 'none';
            loginCard.style.display = 'block';
        });
    }
    
    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    // Redirect if accessing dashboard without login
    if (window.location.pathname.includes('dashboard.html') && !isLoggedIn) {
        window.location.href = 'login.html';
    }
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Clear previous errors
    clearFormErrors('login');
    
    // Validation
    let isValid = true;
    
    if (!email) {
        showFieldError('loginEmailError', 'Email is required');
        isValid = false;
    } else if (!validateEmail(email)) {
        showFieldError('loginEmailError', 'Please enter a valid email');
        isValid = false;
    }
    
    if (!password) {
        showFieldError('loginPasswordError', 'Password is required');
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Simulate authentication (in real app, this would be an API call)
    if (email === 'student@eduspark.com' && password === 'password123') {
        currentUser = {
            name: 'Priya Sharma',
            email: email,
            joinDate: new Date().toISOString()
        };
        
        isLoggedIn = true;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        showNotification('Login successful! Welcome back.');
        
        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } else {
        showFieldError('loginPasswordError', 'Invalid email or password');
    }
}

function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    
    // Clear previous errors
    clearFormErrors('signup');
    
    // Validation
    let isValid = true;
    
    if (!name.trim()) {
        showFieldError('signupNameError', 'Name is required');
        isValid = false;
    }
    
    if (!email) {
        showFieldError('signupEmailError', 'Email is required');
        isValid = false;
    } else if (!validateEmail(email)) {
        showFieldError('signupEmailError', 'Please enter a valid email');
        isValid = false;
    }
    
    if (!password) {
        showFieldError('signupPasswordError', 'Password is required');
        isValid = false;
    } else if (password.length < 6) {
        showFieldError('signupPasswordError', 'Password must be at least 6 characters');
        isValid = false;
    }
    
    if (!confirmPassword) {
        showFieldError('signupConfirmPasswordError', 'Please confirm your password');
        isValid = false;
    } else if (password !== confirmPassword) {
        showFieldError('signupConfirmPasswordError', 'Passwords do not match');
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Simulate account creation
    currentUser = {
        name: name.trim(),
        email: email,
        joinDate: new Date().toISOString()
    };
    
    isLoggedIn = true;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    showNotification('Account created successfully! Welcome to EduSpark.');
    
    // Redirect to dashboard
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1000);
}

function handleLogout() {
    currentUser = null;
    isLoggedIn = false;
    localStorage.removeItem('currentUser');
    
    showNotification('Logged out successfully');
    updateNavigationState();
    
    // Redirect to home if on dashboard
    if (window.location.pathname.includes('dashboard.html')) {
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }
}

function showFieldError(fieldId, message) {
    const errorElement = document.getElementById(fieldId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearFormErrors(formType) {
    const errorFields = document.querySelectorAll(`#${formType}Form .error-message`);
    errorFields.forEach(field => {
        field.textContent = '';
    });
}

// ==================== DASHBOARD MANAGEMENT ====================

function initializeDashboard() {
    if (!isLoggedIn) {
        window.location.href = 'login.html';
        return;
    }
    
    // Update student name
    const studentNameElement = document.getElementById('studentName');
    if (studentNameElement && currentUser) {
        studentNameElement.textContent = currentUser.name;
    }
    
    // Render dashboard content
    renderEnrolledCourses();
    renderRecommendedCourses();
    updateDashboardStats();
}

function updateDashboardStats() {
    const enrolledCourses = coursesData.filter(course => course.enrolled);
    const completedCourses = enrolledCourses.filter(() => Math.random() > 0.7); // Simulate completion
    
    // Update stats
    const enrolledCount = document.getElementById('enrolledCount');
    const completedCount = document.getElementById('completedCount');
    const progressPercent = document.getElementById('progressPercent');
    const studyStreak = document.getElementById('studyStreak');
    
    if (enrolledCount) enrolledCount.textContent = enrolledCourses.length;
    if (completedCount) completedCount.textContent = completedCourses.length;
    if (progressPercent) {
        const percent = enrolledCourses.length > 0 ? 
            Math.round((completedCourses.length / enrolledCourses.length) * 100) : 0;
        progressPercent.textContent = `${percent}%`;
    }
    if (studyStreak) studyStreak.textContent = Math.floor(Math.random() * 30) + 1;
}

// ==================== CONTACT FORM ====================

function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
}

function handleContactForm(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    
    // Clear previous errors
    document.querySelectorAll('#contactForm .error-message').forEach(error => {
        error.textContent = '';
    });
    
    // Validation
    let isValid = true;
    
    if (!name.trim()) {
        showFieldError('nameError', 'Name is required');
        isValid = false;
    }
    
    if (!email) {
        showFieldError('emailError', 'Email is required');
        isValid = false;
    } else if (!validateEmail(email)) {
        showFieldError('emailError', 'Please enter a valid email');
        isValid = false;
    }
    
    if (!phone) {
        showFieldError('phoneError', 'Phone number is required');
        isValid = false;
    } else if (!validatePhone(phone)) {
        showFieldError('phoneError', 'Please enter a valid phone number');
        isValid = false;
    }
    
    if (!message.trim()) {
        showFieldError('messageError', 'Message is required');
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Simulate form submission
    showNotification('Thank you for your message! We\'ll get back to you soon.');
    
    // Reset form
    contactForm.reset();
}

// ==================== MODAL MANAGEMENT ====================

function initializeModals() {
    const modal = document.getElementById('courseModal');
    const closeModal = document.getElementById('closeModal');
    
    if (modal && closeModal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });
        
        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
}

// ==================== SMOOTH SCROLLING ====================

function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ==================== INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize theme
    initializeTheme();
    
    // Initialize navigation
    initializeNavigation();
    
    // Initialize authentication
    initializeAuth();
    
    // Initialize modals
    initializeModals();
    
    // Initialize smooth scrolling
    initializeSmoothScroll();
    
    // Page-specific initialization
    const currentPage = window.location.pathname.split('/').pop();
    
    switch (currentPage) {
        case 'index.html':
        case '':
            // Load featured courses on homepage
            renderCourses(coursesData, 'featuredCourses', 3);
            initializeContactForm();
            break;
            
        case 'courses.html':
            // Load all courses and initialize filters
            renderCourses(coursesData, 'coursesGrid');
            initializeCourseFilters();
            break;
            
        case 'dashboard.html':
            // Initialize dashboard
            initializeDashboard();
            break;
            
        case 'login.html':
            // Authentication is already initialized
            break;
    }
    
    // Theme toggle event listener
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Add loading animations
    document.body.classList.add('fade-in');
    
    // Lazy load images (if any)
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    console.log('EduSpark Learning Platform initialized successfully! 🚀');
});

// ==================== PERFORMANCE OPTIMIZATIONS ====================

// Preload critical pages
function preloadPage(url) {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = url;
    document.head.appendChild(link);
}

// Preload important pages
setTimeout(() => {
    preloadPage('courses.html');
    preloadPage('login.html');
    if (isLoggedIn) {
        preloadPage('dashboard.html');
    }
}, 2000);

// Service Worker registration (for future PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment when you have a service worker
        // navigator.serviceWorker.register('/sw.js')
        //   .then(registration => console.log('SW registered'))
        //   .catch(registrationError => console.log('SW registration failed'));
    });
}

// Export functions for global access
window.enrollInCourse = enrollInCourse;
window.toggleTheme = toggleTheme;