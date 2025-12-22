/**
 * auth.js - Authentication logic for signup and login
 * Handles form validation and mock authentication using localStorage
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname;
    
    // Initialize based on current page
    if (currentPage.includes('signup.html')) {
        initializeSignup();
    } else if (currentPage.includes('login.html')) {
        initializeLogin();
    }
});

/**
 * Initialize signup page
 */
function initializeSignup() {
    const signupForm = document.getElementById('signupForm');
    const passwordInput = document.getElementById('password');
    
    // Add password strength indicator
    if (passwordInput) {
        passwordInput.addEventListener('input', updatePasswordStrength);
    }
    
    // Handle form submission
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignupSubmit);
    }
}

/**
 * Initialize login page
 */
function initializeLogin() {
    const loginForm = document.getElementById('loginForm');
    
    // Handle form submission
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginSubmit);
    }
}

/**
 * Handle signup form submission
 * @param {Event} e - Form submit event
 */
function handleSignupSubmit(e) {
    e.preventDefault();
    
    // Clear previous errors
    clearAllErrors();
    
    // Get form values
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const role = document.getElementById('role').value;
    
    // Validate form
    let isValid = true;
    
    // Validate full name
    if (!fullName) {
        showError('fullNameError', 'Full name is required');
        isValid = false;
    } else if (fullName.length < 3) {
        showError('fullNameError', 'Name must be at least 3 characters');
        isValid = false;
    }
    
    // Validate email
    if (!email) {
        showError('emailError', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate password
    if (!password) {
        showError('passwordError', 'Password is required');
        isValid = false;
    } else if (password.length < 8) {
        showError('passwordError', 'Password must be at least 8 characters');
        isValid = false;
    }
    
    // Validate confirm password
    if (!confirmPassword) {
        showError('confirmPasswordError', 'Please confirm your password');
        isValid = false;
    } else if (password !== confirmPassword) {
        showError('confirmPasswordError', 'Passwords do not match');
        isValid = false;
    }
    
    // Validate role
    if (!role) {
        showError('roleError', 'Please select a role');
        isValid = false;
    }
    
    // If all valid, proceed with mock signup
    if (isValid) {
        performSignup({ fullName, email, password, role });
    }
}

/**
 * Handle login form submission
 * @param {Event} e - Form submit event
 */
function handleLoginSubmit(e) {
    e.preventDefault();
    
    // Clear previous errors
    clearAllErrors();
    
    // Get form values
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Validate form
    let isValid = true;
    
    // Validate email
    if (!email) {
        showError('emailError', 'Email is required');
        isValid = false;
    }
    
    // Validate password
    if (!password) {
        showError('passwordError', 'Password is required');
        isValid = false;
    } else if (password.length < 8) {
        showError('passwordError', 'Password must be at least 8 characters');
        isValid = false;
    }
    
    // If all valid, proceed with mock login
    if (isValid) {
        performLogin({ email, password, rememberMe });
    }
}

/**
 * Perform mock signup - Store user in localStorage
 * @param {Object} userData - User data object
 */
function performSignup(userData) {
    const signupBtn = document.getElementById('signupBtn');
    
    // Add loading state
    signupBtn.classList.add('loading');
    signupBtn.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        // Check if user already exists
        const existingUser = localStorage.getItem('user_' + userData.email);
        
        if (existingUser) {
            signupBtn.classList.remove('loading');
            signupBtn.disabled = false;
            showAlert('error', 'An account with this email already exists');
            return;
        }
        
        // Store user data (exclude password in real app, but for demo we'll hash it simply)
        const userToStore = {
            fullName: userData.fullName,
            email: userData.email,
            password: btoa(userData.password), // Simple base64 encoding (NOT secure for production)
            role: userData.role,
            createdAt: new Date().toISOString()
        };
        
        localStorage.setItem('user_' + userData.email, JSON.stringify(userToStore));
        
        // Set current user
        localStorage.setItem('currentUser', JSON.stringify({
            fullName: userData.fullName,
            email: userData.email,
            role: userData.role
        }));
        
        // Show success and redirect
        showAlert('success', 'Account created successfully! Redirecting...');
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    }, 1000);
}

/**
 * Perform mock login - Validate against localStorage
 * @param {Object} credentials - Login credentials
 */
function performLogin(credentials) {
    const loginBtn = document.getElementById('loginBtn');
    
    // Add loading state
    loginBtn.classList.add('loading');
    loginBtn.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        // Retrieve user from localStorage
        const storedUserData = localStorage.getItem('user_' + credentials.email);
        
        if (!storedUserData) {
            loginBtn.classList.remove('loading');
            loginBtn.disabled = false;
            showAlert('error', 'Invalid email or password');
            return;
        }
        
        const user = JSON.parse(storedUserData);
        
        // Verify password (simple base64 decode for demo)
        const decodedPassword = atob(user.password);
        
        if (decodedPassword !== credentials.password) {
            loginBtn.classList.remove('loading');
            loginBtn.disabled = false;
            showAlert('error', 'Invalid email or password');
            return;
        }
        
        // Set current user
        localStorage.setItem('currentUser', JSON.stringify({
            fullName: user.fullName,
            email: user.email,
            role: user.role
        }));
        
        // Show success and redirect
        showAlert('success', 'Login successful! Redirecting...');
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    }, 1000);
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Show error message for a field
 * @param {string} errorId - ID of error span element
 * @param {string} message - Error message to display
 */
function showError(errorId, message) {
    const errorElement = document.getElementById(errorId);
    const inputId = errorId.replace('Error', '');
    const inputElement = document.getElementById(inputId);
    
    if (errorElement) {
        errorElement.textContent = message;
    }
    
    if (inputElement) {
        inputElement.classList.add('error');
    }
}

/**
 * Clear all error messages
 */
function clearAllErrors() {
    const errorElements = document.querySelectorAll('.form-error');
    const inputElements = document.querySelectorAll('.form-input, .form-select');
    
    errorElements.forEach(el => el.textContent = '');
    inputElements.forEach(el => el.classList.remove('error'));
}

/**
 * Show alert message
 * @param {string} type - 'success' or 'error'
 * @param {string} message - Message to display
 */
function showAlert(type, message) {
    const alertContainer = document.getElementById('alertContainer');
    
    if (!alertContainer) return;
    
    const alertHTML = `
        <div class="alert alert-${type}">
            <span class="alert-icon">${type === 'success' ? '✓' : '✕'}</span>
            ${message}
        </div>
    `;
    
    alertContainer.innerHTML = alertHTML;
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        alertContainer.innerHTML = '';
    }, 5000);
}

/**
 * Update password strength indicator
 */
function updatePasswordStrength() {
    const password = this.value;
    const strengthContainer = document.getElementById('passwordStrength');
    const strengthBar = document.getElementById('passwordStrengthBar');
    
    if (!password) {
        strengthContainer.style.display = 'none';
        return;
    }
    
    strengthContainer.style.display = 'block';
    
    // Calculate strength
    let strength = 0;
    
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;
    
    // Update bar
    strengthBar.className = 'password-strength-bar';
    
    if (strength <= 2) {
        strengthBar.classList.add('password-strength-weak');
    } else if (strength <= 4) {
        strengthBar.classList.add('password-strength-medium');
    } else {
        strengthBar.classList.add('password-strength-strong');
    }
}
