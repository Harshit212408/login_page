document.addEventListener('DOMContentLoaded', function() {
    const authContainer = document.getElementById('authContainer');
    const loginView = document.getElementById('loginView');
    const registerView = document.getElementById('registerView');
    const dashboardView = document.getElementById('dashboardView');
    const showRegister = document.getElementById('showRegister');
    const showLogin = document.getElementById('showLogin');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const logoutBtn = document.getElementById('logoutBtn');
    const notification = document.getElementById('notification');
    const passwordToggles = document.querySelectorAll('.password-toggle');
    const dashboardUsername = document.getElementById('dashboardUsername');
    const dashboardEmail = document.getElementById('dashboardEmail');
    const welcomeUsername = document.getElementById('welcomeUsername');
    let users = JSON.parse(localStorage.getItem('users')) || [];
    let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
    if (currentUser) {
        showDashboard(currentUser);
    }

    showRegister.addEventListener('click', function(e) {
        e.preventDefault();
        switchView('register');
    });

    showLogin.addEventListener('click', function(e) {
        e.preventDefault();
        switchView('login');
    });

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        loginUser();
    });

    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        registerUser();
    });

    logoutBtn.addEventListener('click', logoutUser);

    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            if (input.type === 'password') {
                input.type = 'text';
                this.innerHTML = '<i class="fas fa-eye-slash"></i>';
            } else {
                input.type = 'password';
                this.innerHTML = '<i class="fas fa-eye"></i>';
            }
        });
    });

    // Functions
    function switchView(view) {
        loginView.classList.remove('active');
        registerView.classList.remove('active');
        dashboardView.classList.remove('active');
        
        if (view === 'login') {
            loginView.classList.add('active');
        } else if (view === 'register') {
            registerView.classList.add('active');
        } else if (view === 'dashboard') {
            dashboardView.classList.add('active');
        }
    }

    function loginUser() {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        // Simple validation
        if (!email || !password) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        // Check if user exists
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            currentUser = {
                name: user.name,
                email: user.email
            };
            
            // Save to localStorage (in a real app, you'd use session tokens)
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            
            showDashboard(currentUser);
            showNotification('Login successful!', 'success');
        } else {
            showNotification('Invalid email or password', 'error');
        }
    }

    function registerUser() {
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        const termsAgreed = document.getElementById('termsAgreement').checked;
        
        // Validation
        if (!name || !email || !password || !confirmPassword) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        if (password !== confirmPassword) {
            showNotification('Passwords do not match', 'error');
            return;
        }
        
        if (!termsAgreed) {
            showNotification('You must agree to the terms', 'error');
            return;
        }
        
        // Check if user already exists
        if (users.some(u => u.email === email)) {
            showNotification('Email already registered', 'error');
            return;
        }
        
        // Add new user (in a real app, you'd hash the password)
        const newUser = {
            name,
            email,
            password
        };
        
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        // Auto-login the new user
        currentUser = {
            name,
            email
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        showDashboard(currentUser);
        showNotification('Registration successful!', 'success');
    }

    function logoutUser() {
        currentUser = null;
        localStorage.removeItem('currentUser');
        switchView('login');
        showNotification('Logged out successfully', 'success');
        
        // Reset forms
        loginForm.reset();
        registerForm.reset();
    }

    function showDashboard(user) {
        dashboardUsername.textContent = user.name;
        dashboardEmail.textContent = user.email;
        welcomeUsername.textContent = user.name;
        switchView('dashboard');
    }

    function showNotification(message, type = 'info') {
        notification.textContent = message;
        notification.className = 'notification show';
        
        if (type === 'success') {
            notification.classList.add('success');
        } else if (type === 'error') {
            notification.classList.add('error');
        }
        
        setTimeout(() => {
            notification.className = 'notification';
        }, 3000);
    }

    // Initialize floating labels
    document.querySelectorAll('.form-group.floating input').forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.querySelector('label').classList.add('active');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.querySelector('label').classList.remove('active');
            }
        });
        
        // Check on page load if inputs have values
        if (input.value) {
            input.parentElement.querySelector('label').classList.add('active');
        }
    });
});