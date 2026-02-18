// Authentication JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Login Form Handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Registration Form Handler
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    // Logout Handler
    const logoutLinks = document.querySelectorAll('.logout');
    logoutLinks.forEach(link => {
        link.addEventListener('click', handleLogout);
    });
});

// Handle Login
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const loginBtn = document.getElementById('loginBtn');
    const loginText = document.getElementById('loginText');
    const loginSpinner = document.getElementById('loginSpinner');
    
    // Basic validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Show loading state
    loginBtn.disabled = true;
    loginText.textContent = 'Signing in...';
    loginSpinner.classList.remove('hidden');
    
    // Simulate API call (replace with real API call)
    setTimeout(() => {
        // Mock authentication
        if (email === 'demo@example.com' && password === 'password123') {
            // Successful login
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userName', email.split('@')[0]);
            
            showNotification('Login successful! Redirecting...', 'success');
            
            // Redirect to dashboard
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        } else {
            // Failed login
            showNotification('Invalid email or password', 'error');
            
            // Reset button state
            loginBtn.disabled = false;
            loginText.textContent = 'Sign In';
            loginSpinner.classList.add('hidden');
        }
    }, 1500);
}

// Handle Registration
function handleRegister(e) {
    e.preventDefault();
    
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const registerBtn = document.getElementById('registerBtn');
    const registerText = document.getElementById('registerText');
    const registerSpinner = document.getElementById('registerSpinner');
    
    // Validation
    if (!fullName || !email || !password || !confirmPassword) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    // Show loading state
    registerBtn.disabled = true;
    registerText.textContent = 'Creating account...';
    registerSpinner.classList.remove('hidden');
    
    // Simulate API call (replace with real API call)
    setTimeout(() => {
        // Store user data in localStorage
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        // Check if user already exists
        const userExists = users.some(user => user.email === email);
        if (userExists) {
            showNotification('User with this email already exists', 'error');
            registerBtn.disabled = false;
            registerText.textContent = 'Create Account';
            registerSpinner.classList.add('hidden');
            return;
        }
        
        // Add new user
        users.push({
            fullName,
            email,
            password: btoa(password) // Simple encoding (use proper hashing in production)
        });
        
        localStorage.setItem('users', JSON.stringify(users));
        
        // Auto-login after registration
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userName', fullName);
        
        showNotification('Account created successfully!', 'success');
        
        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    }, 1500);
}

// Handle Logout
function handleLogout(e) {
    e.preventDefault();
    
    // Clear authentication data
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    
    showNotification('Logged out successfully', 'success');
    
    // Redirect to login page
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Email validation helper
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Check if user is authenticated
function isAuthenticated() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

// Get current user
function getCurrentUser() {
    if (isAuthenticated()) {
        return {
            email: localStorage.getItem('userEmail'),
            name: localStorage.getItem('userName')
        };
    }
    return null;
}

// Update user info in UI
function updateUserUI() {
    const user = getCurrentUser();
    if (user) {
        // Update user name elements
        const userNameElements = document.querySelectorAll('.user-name');
        userNameElements.forEach(el => {
            el.textContent = user.name;
        });
        
        // Update user email elements
        const userEmailElements = document.querySelectorAll('.user-email');
        userEmailElements.forEach(el => {
            el.textContent = user.email;
        });
        
        // Update welcome message
        const welcomeElements = document.querySelectorAll('.welcome-section h1');
        welcomeElements.forEach(el => {
            if (el.textContent.includes('Welcome')) {
                el.textContent = `Welcome back, ${user.name}!`;
            }
        });
    }
}

// Initialize user UI on dashboard
if (window.location.pathname.includes('dashboard.html')) {
    document.addEventListener('DOMContentLoaded', function() {
        updateUserUI();
    });
}