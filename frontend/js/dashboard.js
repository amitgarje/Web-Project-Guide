/**
 * dashboard.js - Dashboard interactions
 * Handles project rendering, checkbox selection (max 2), and comparison modal
 */

// Project data (mock data - will be replaced by API calls in later steps)
const realWorldProjects = [
    {
        id: 1,
        title: 'Smart Attendance System',
        description: 'Build an automated attendance system using face recognition or QR codes. Perfect for learning computer vision and database management.',
        tags: ['Java', 'Python', 'ML', 'Database'],
        techStack: ['Python (OpenCV)', 'Flask/Django', 'MySQL', 'Face Recognition API'],
        reasoning: 'This project is ideal for computer vision applications. Python with OpenCV provides robust face detection, while Flask handles the web interface efficiently.'
    },
    {
        id: 2,
        title: 'Online Quiz Platform',
        description: 'Create a web-based quiz application with timer functionality and result analytics. Great for understanding full-stack web development.',
        tags: ['Web', 'JavaScript', 'Node.js'],
        techStack: ['React.js', 'Node.js + Express', 'MongoDB', 'Socket.io (for real-time)'],
        reasoning: 'MERN stack is perfect for this interactive web application. Socket.io enables real-time timer synchronization across clients.'
    },
    {
        id: 3,
        title: 'Project Recommendation System',
        description: 'Develop an ML-powered system that suggests projects based on student skills and interests. Excellent for learning recommendation algorithms.',
        tags: ['ML', 'Python', 'AI'],
        techStack: ['Python (Scikit-learn)', 'Flask', 'PostgreSQL', 'TensorFlow/PyTorch'],
        reasoning: 'Machine learning recommendation systems are best implemented in Python. Scikit-learn provides collaborative filtering algorithms, while TensorFlow enables deep learning approaches.'
    },
    {
        id: 4,
        title: 'E-Commerce Platform',
        description: 'Build a complete online shopping system with cart, payment integration, and order tracking.',
        tags: ['Web', 'Java', 'Spring Boot'],
        techStack: ['Spring Boot', 'React', 'MySQL', 'Stripe/Razorpay API'],
        reasoning: 'Spring Boot provides enterprise-grade backend features like security and transaction management, essential for e-commerce applications.'
    }
];

const hackathonProjects = [
    {
        id: 5,
        title: 'Medicine Delivery App',
        description: 'Build a mobile app for ordering medicines with real-time tracking. Covers API integration, mobile UI/UX, and location services.',
        tags: ['Mobile', 'React Native', 'API'],
        techStack: ['React Native', 'Node.js', 'MongoDB', 'Google Maps API'],
        reasoning: 'React Native allows cross-platform development with a single codebase. Node.js backend handles real-time updates efficiently.'
    },
    {
        id: 6,
        title: 'Real-Time Disaster Alert System',
        description: 'Create a system that sends alerts during natural disasters using geolocation and notification services.',
        tags: ['Web', 'Real-time', 'API'],
        techStack: ['Node.js + Socket.io', 'React', 'Firebase', 'Twilio API'],
        reasoning: 'Real-time communication is critical for disaster alerts. Socket.io ensures instant message delivery, while Firebase provides scalable cloud infrastructure.'
    },
    {
        id: 7,
        title: 'Student Mental Health Chatbot',
        description: 'AI-powered chatbot to provide mental health support and resources to students.',
        tags: ['AI', 'NLP', 'Chatbot'],
        techStack: ['Python (NLTK/spaCy)', 'Dialogflow', 'Flask', 'PostgreSQL'],
        reasoning: 'Natural Language Processing in Python combined with Dialogflow creates an intelligent conversational interface. PostgreSQL stores conversation history for analysis.'
    }
];

// State management
let selectedProjects = [];
let allProjects = [];

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    loadUserInfo();
    renderProjects();
    initializeEventListeners();
});

/**
 * Check if user is authenticated
 * Redirect to login if not
 */
function checkAuth() {
    const currentUser = localStorage.getItem('currentUser');
    
    if (!currentUser) {
        window.location.href = 'login.html';
    }
}

/**
 * Load and display user information
 */
function loadUserInfo() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (currentUser) {
        // Update welcome title
        const welcomeTitle = document.getElementById('welcomeTitle');
        if (welcomeTitle) {
            welcomeTitle.textContent = `Welcome, ${currentUser.fullName}! 👋`;
        }
        
        // Update user name
        const userName = document.getElementById('userName');
        if (userName) {
            userName.textContent = currentUser.fullName;
        }
        
        // Update user avatar
        const userAvatar = document.getElementById('userAvatar');
        if (userAvatar) {
            const initials = currentUser.fullName.split(' ').map(n => n[0]).join('').toUpperCase();
            userAvatar.textContent = initials;
        }
    }
}

/**
 * Render all projects
 */
function renderProjects() {
    renderProjectSection('realWorldProjects', realWorldProjects);
    renderProjectSection('hackathonProjects', hackathonProjects);
    
    // Store all projects for comparison
    allProjects = [...realWorldProjects, ...hackathonProjects];
}

/**
 * Render projects in a specific section
 * @param {string} containerId - ID of container element
 * @param {Array} projects - Array of project objects
 */
function renderProjectSection(containerId, projects) {
    const container = document.getElementById(containerId);
    
    if (!container) return;
    
    container.innerHTML = projects.map(project => `
        <div class="dashboard-project-card" data-project-id="${project.id}">
            <div class="card-checkbox-container">
                <input 
                    type="checkbox" 
                    class="card-checkbox" 
                    id="checkbox-${project.id}"
                    data-project-id="${project.id}"
                >
            </div>
            <div class="card-content">
                <h3 class="card-title-dashboard">${project.title}</h3>
                <p class="card-description-dashboard">${project.description}</p>
                <div class="tech-tags">
                    ${project.tags.map(tag => `
                        <span class="tech-tag ${getTagClass(tag)}">${tag}</span>
                    `).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

/**
 * Get CSS class for tech tag
 * @param {string} tag - Tag name
 * @returns {string} - CSS class
 */
function getTagClass(tag) {
    const tagLower = tag.toLowerCase();
    
    if (tagLower.includes('java')) return 'tag-java';
    if (tagLower.includes('web') || tagLower.includes('react') || tagLower.includes('node')) return 'tag-web';
    if (tagLower.includes('ml') || tagLower.includes('ai')) return 'tag-ml';
    if (tagLower.includes('mobile')) return 'tag-mobile';
    
    return '';
}

/**
 * Initialize event listeners
 */
function initializeEventListeners() {
    // Checkbox change events
    document.querySelectorAll('.card-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', handleCheckboxChange);
    });
    
    // Card click events
    document.querySelectorAll('.dashboard-project-card').forEach(card => {
        card.addEventListener('click', handleCardClick);
    });
    
    // Compare button
    const compareBtn = document.getElementById('compareBtn');
    if (compareBtn) {
        compareBtn.addEventListener('click', showComparisonModal);
    }
    
    // Clear button
    const clearBtn = document.getElementById('clearBtn');
    if (clearBtn) {
        clearBtn.addEventListener('click', clearSelection);
    }
    
    // Close modal on overlay click
    const modalOverlay = document.getElementById('comparisonModal');
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeComparisonModal();
            }
        });
    }
}

/**
 * Handle checkbox change
 * @param {Event} e - Change event
 */
function handleCheckboxChange(e) {
    e.stopPropagation();
    
    const projectId = parseInt(this.dataset.projectId);
    const card = document.querySelector(`.dashboard-project-card[data-project-id="${projectId}"]`);
    
    if (this.checked) {
        // Check if already 2 selected
        if (selectedProjects.length >= 2) {
            this.checked = false;
            alert('You can only select up to 2 projects for comparison');
            return;
        }
        
        selectedProjects.push(projectId);
        card.classList.add('selected');
    } else {
        selectedProjects = selectedProjects.filter(id => id !== projectId);
        card.classList.remove('selected');
    }
    
    updateCompareSection();
}

/**
 * Handle card click (toggle checkbox)
 * @param {Event} e - Click event
 */
function handleCardClick(e) {
    // Don't toggle if clicking checkbox directly
    if (e.target.classList.contains('card-checkbox')) return;
    
    const projectId = parseInt(this.dataset.projectId);
    const checkbox = document.getElementById(`checkbox-${projectId}`);
    
    if (checkbox) {
        checkbox.checked = !checkbox.checked;
        checkbox.dispatchEvent(new Event('change'));
    }
}

/**
 * Update compare section visibility and button state
 */
function updateCompareSection() {
    const compareSection = document.getElementById('compareSection');
    const compareBtn = document.getElementById('compareBtn');
    const compareCount = document.getElementById('compareCount');
    
    if (selectedProjects.length > 0) {
        compareSection.classList.add('visible');
        compareCount.textContent = `${selectedProjects.length} selected`;
        
        if (selectedProjects.length === 2) {
            compareBtn.disabled = false;
        } else {
            compareBtn.disabled = true;
        }
    } else {
        compareSection.classList.remove('visible');
    }
}

/**
 * Clear all selections
 */
function clearSelection() {
    selectedProjects.forEach(projectId => {
        const checkbox = document.getElementById(`checkbox-${projectId}`);
        const card = document.querySelector(`.dashboard-project-card[data-project-id="${projectId}"]`);
        
        if (checkbox) checkbox.checked = false;
        if (card) card.classList.remove('selected');
    });
    
    selectedProjects = [];
    updateCompareSection();
}

/**
 * Show comparison modal with selected projects
 */
function showComparisonModal() {
    if (selectedProjects.length !== 2) return;
    
    const project1 = allProjects.find(p => p.id === selectedProjects[0]);
    const project2 = allProjects.find(p => p.id === selectedProjects[1]);
    
    if (!project1 || !project2) return;
    
    const modalBody = document.getElementById('modalBody');
    const modal = document.getElementById('comparisonModal');
    
    // Generate comparison content
    modalBody.innerHTML = `
        <div class="comparison-grid">
            <div class="comparison-item">
                <h3 class="comparison-project-title">${project1.title}</h3>
                <p class="comparison-project-description">${project1.description}</p>
                
                <h4 class="comparison-section-title">Suggested Tech Stack</h4>
                <ul class="tech-stack-list">
                    ${project1.techStack.map(tech => `<li>${tech}</li>`).join('')}
                </ul>
            </div>
            
            <div class="comparison-item">
                <h3 class="comparison-project-title">${project2.title}</h3>
                <p class="comparison-project-description">${project2.description}</p>
                
                <h4 class="comparison-section-title">Suggested Tech Stack</h4>
                <ul class="tech-stack-list">
                    ${project2.techStack.map(tech => `<li>${tech}</li>`).join('')}
                </ul>
            </div>
        </div>
        
        <div class="reasoning-box">
            <h4 class="reasoning-title">Why These Tech Stacks?</h4>
            <p class="reasoning-text">
                <strong>${project1.title}:</strong> ${project1.reasoning}
            </p>
            <p class="reasoning-text" style="margin-top: 1rem;">
                <strong>${project2.title}:</strong> ${project2.reasoning}
            </p>
        </div>
        
        <div class="reasoning-box" style="margin-top: 1.5rem; background-color: rgba(74, 144, 226, 0.1); border-left-color: #4A90E2;">
            <h4 class="reasoning-title" style="color: #4A90E2;">💡 Recommendation</h4>
            <p class="reasoning-text">
                Both projects are excellent choices! Consider your current skill level and learning goals:
                <br><br>
                • Choose <strong>${project1.title}</strong> if you want to focus on ${project1.tags.slice(0, 2).join(' and ')} technologies.
                <br>
                • Choose <strong>${project2.title}</strong> if you're more interested in ${project2.tags.slice(0, 2).join(' and ')} development.
            </p>
        </div>
    `;
    
    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

/**
 * Close comparison modal
 */
function closeComparisonModal() {
    const modal = document.getElementById('comparisonModal');
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

/**
 * Handle logout
 */
function handleLogout() {
    const confirmLogout = confirm('Are you sure you want to logout?');
    
    if (confirmLogout) {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    }
}

// Make logout function globally accessible
window.handleLogout = handleLogout;
window.closeComparisonModal = closeComparisonModal;
