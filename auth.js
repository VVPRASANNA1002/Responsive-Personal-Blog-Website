// Complete Auth System - Modern Authentication Manager
class AuthManager {
    constructor() {
        this.currentUser = null;
        this.token = localStorage.getItem('auth_token');
        this.refreshToken = localStorage.getItem('refresh_token');
        this.isInitialized = false;
        this.init();
    }

    async init() {
        await this.loadCurrentUser();
        this.setupAuthUI();
        this.setupEventListeners();
        this.setupAuthGuard();
        this.isInitialized = true;
        console.log('🔐 AuthManager initialized');
    }

    async loadCurrentUser() {
        if (this.token) {
            try {
                this.currentUser = await this.verifyToken(this.token);
                this.updateUIForAuthState();
            } catch (error) {
                console.error('Token verification failed:', error);
                await this.logout();
            }
        }
    }

    async verifyToken(token) {
        await new Promise(resolve => setTimeout(resolve, 100));
        const userData = localStorage.getItem('user_data');
        if (userData) return JSON.parse(userData);
        throw new Error('Invalid token');
    }

    setupAuthUI() {
        this.createAuthModals();
        this.updateUIForAuthState();
    }

    createAuthModals() {
        this.removeAuthModals();

        const loginModal = document.createElement('div');
        loginModal.id = 'loginModal';
        loginModal.className = 'auth-modal';
        loginModal.innerHTML = this.getLoginModalHTML();
        document.body.appendChild(loginModal);

        const signupModal = document.createElement('div');
        signupModal.id = 'signupModal';
        signupModal.className = 'auth-modal';
        signupModal.innerHTML = this.getSignupModalHTML();
        document.body.appendChild(signupModal);

        this.createProfileDropdown();
    }

    getLoginModalHTML() {
        return `
            <div class="auth-modal-content">
                <div class="auth-modal-header">
                    <h2>Welcome Back</h2>
                    <p>Sign in to your account to continue</p>
                    <button class="close-auth-modal" data-modal="loginModal">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <form class="auth-form" id="loginForm">
                    <div class="form-group">
                        <label for="loginEmail">Email Address</label>
                        <input type="email" id="loginEmail" required placeholder="Enter your email">
                        <div class="input-icon">
                            <i class="fas fa-envelope"></i>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="loginPassword">Password</label>
                        <input type="password" id="loginPassword" required placeholder="Enter your password">
                        <div class="input-icon">
                            <i class="fas fa-lock"></i>
                        </div>
                        <button type="button" class="toggle-password" data-target="loginPassword">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>

                    <div class="form-options">
                        <label class="checkbox-container">
                            <input type="checkbox" id="rememberMe">
                            <span class="checkmark"></span>
                            Remember me
                        </label>
                        <a href="#" class="forgot-password">Forgot password?</a>
                    </div>

                    <button type="submit" class="btn btn-primary btn-block btn-lg" id="loginSubmit">
                        <span class="btn-text">Sign In</span>
                        <div class="btn-loading">
                            <div class="spinner"></div>
                        </div>
                    </button>
                </form>

                <div class="auth-divider">
                    <span>Or continue with</span>
                </div>

                <div class="social-auth-buttons">
                    <button class="social-auth-btn google-auth" data-provider="google">
                        <img src="https://www.google.com/favicon.ico" alt="Google">
                        Google
                    </button>
                    <button class="social-auth-btn github-auth" data-provider="github">
                        <i class="fab fa-github"></i>
                        GitHub
                    </button>
                    <button class="social-auth-btn twitter-auth" data-provider="twitter">
                        <i class="fab fa-twitter"></i>
                        Twitter
                    </button>
                </div>

                <div class="auth-switch">
                    Don't have an account? 
                    <a href="#" class="switch-to-signup">Sign up</a>
                </div>
            </div>
        `;
    }

    getSignupModalHTML() {
        return `
            <div class="auth-modal-content">
                <div class="auth-modal-header">
                    <h2>Join BlogMaster</h2>
                    <p>Create your account to start your blogging journey</p>
                    <button class="close-auth-modal" data-modal="signupModal">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <form class="auth-form" id="signupForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label for="signupFirstName">First Name</label>
                            <input type="text" id="signupFirstName" required placeholder="First name">
                            <div class="input-icon">
                                <i class="fas fa-user"></i>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="signupLastName">Last Name</label>
                            <input type="text" id="signupLastName" required placeholder="Last name">
                            <div class="input-icon">
                                <i class="fas fa-user"></i>
                            </div>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="signupEmail">Email Address</label>
                        <input type="email" id="signupEmail" required placeholder="Enter your email">
                        <div class="input-icon">
                            <i class="fas fa-envelope"></i>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="signupPassword">Password</label>
                        <input type="password" id="signupPassword" required placeholder="Create a password">
                        <div class="input-icon">
                            <i class="fas fa-lock"></i>
                        </div>
                        <button type="button" class="toggle-password" data-target="signupPassword">
                            <i class="fas fa-eye"></i>
                        </button>
                        <div class="password-strength">
                            <div class="strength-bar"></div>
                            <span class="strength-text">Password strength</span>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="signupConfirmPassword">Confirm Password</label>
                        <input type="password" id="signupConfirmPassword" required placeholder="Confirm your password">
                        <div class="input-icon">
                            <i class="fas fa-lock"></i>
                        </div>
                    </div>

                    <div class="form-options">
                        <label class="checkbox-container">
                            <input type="checkbox" id="acceptTerms" required>
                            <span class="checkmark"></span>
                            I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
                        </label>
                        <label class="checkbox-container">
                            <input type="checkbox" id="newsletterOptIn">
                            <span class="checkmark"></span>
                            Send me blogging tips and updates
                        </label>
                    </div>

                    <button type="submit" class="btn btn-primary btn-block btn-lg" id="signupSubmit">
                        <span class="btn-text">Create Account</span>
                        <div class="btn-loading">
                            <div class="spinner"></div>
                        </div>
                    </button>
                </form>

                <div class="auth-divider">
                    <span>Or sign up with</span>
                </div>

                <div class="social-auth-buttons">
                    <button class="social-auth-btn google-auth" data-provider="google">
                        <img src="https://www.google.com/favicon.ico" alt="Google">
                        Google
                    </button>
                    <button class="social-auth-btn github-auth" data-provider="github">
                        <i class="fab fa-github"></i>
                        GitHub
                    </button>
                    <button class="social-auth-btn twitter-auth" data-provider="twitter">
                        <i class="fab fa-twitter"></i>
                        Twitter
                    </button>
                </div>

                <div class="auth-switch">
                    Already have an account? 
                    <a href="#" class="switch-to-login">Sign in</a>
                </div>
            </div>
        `;
    }

    createProfileDropdown() {
        const dropdown = document.createElement('div');
        dropdown.id = 'profileDropdown';
        dropdown.className = 'profile-dropdown';
        dropdown.innerHTML = this.getProfileDropdownHTML();
        document.body.appendChild(dropdown);
    }

    getProfileDropdownHTML() {
        return `
            <div class="dropdown-content">
                <div class="dropdown-header">
                    <div class="user-avatar">
                        <img src="" alt="Profile" id="dropdownAvatar">
                    </div>
                    <div class="user-info">
                        <div class="user-name" id="dropdownName"></div>
                        <div class="user-email" id="dropdownEmail"></div>
                    </div>
                </div>
                
                <div class="dropdown-menu">
                    <a href="/profile.html" class="dropdown-item">
                        <i class="fas fa-user"></i>
                        My Profile
                    </a>
                    <a href="/my-posts.html" class="dropdown-item">
                        <i class="fas fa-file-alt"></i>
                        My Posts
                    </a>
                    <a href="/saved.html" class="dropdown-item">
                        <i class="fas fa-bookmark"></i>
                        Saved Posts
                    </a>
                    <a href="/settings.html" class="dropdown-item">
                        <i class="fas fa-cog"></i>
                        Settings
                    </a>
                    
                    <div class="dropdown-divider"></div>
                    
                    <button class="dropdown-item logout-btn">
                        <i class="fas fa-sign-out-alt"></i>
                        Sign Out
                    </button>
                </div>
            </div>
        `;
    }

    setupEventListeners() {
        // Auth buttons
        document.addEventListener('click', (e) => {
            if (e.target.closest('#loginBtn')) this.showLoginModal();
            if (e.target.closest('#signupBtn')) this.showSignupModal();
            if (e.target.closest('.close-auth-modal')) {
                this.hideAuthModal(e.target.closest('.close-auth-modal').dataset.modal);
            }
            if (e.target.closest('.switch-to-signup')) {
                e.preventDefault();
                this.hideAuthModal('loginModal');
                this.showSignupModal();
            }
            if (e.target.closest('.switch-to-login')) {
                e.preventDefault();
                this.hideAuthModal('signupModal');
                this.showLoginModal();
            }
            if (e.target.closest('.logout-btn')) {
                this.logout();
            }
        });

        // Forms
        document.addEventListener('submit', (e) => {
            if (e.target.id === 'loginForm') {
                e.preventDefault();
                this.handleLogin(e.target);
            }
            if (e.target.id === 'signupForm') {
                e.preventDefault();
                this.handleSignup(e.target);
            }
        });

        // Social auth
        document.addEventListener('click', (e) => {
            if (e.target.closest('.social-auth-btn')) {
                const provider = e.target.closest('.social-auth-btn').dataset.provider;
                this.handleSocialAuth(provider);
            }
        });

        // Profile dropdown
        document.addEventListener('click', (e) => {
            if (e.target.closest('.user-avatar') || e.target.closest('.user-info')) {
                this.toggleProfileDropdown();
            }
        });

        // Password visibility
        document.addEventListener('click', (e) => {
            if (e.target.closest('.toggle-password')) {
                this.togglePasswordVisibility(e.target.closest('.toggle-password'));
            }
        });

        // Password strength
        document.addEventListener('input', (e) => {
            if (e.target.id === 'signupPassword') {
                this.updatePasswordStrength(e.target.value);
            }
        });

        // Close dropdowns on outside click
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.profile-dropdown') && !e.target.closest('.user-avatar')) {
                this.hideProfileDropdown();
            }
            if (e.target.classList.contains('auth-modal')) {
                this.hideAllAuthModals();
            }
        });
    }

    setupAuthGuard() {
        const protectedRoutes = ['/profile', '/my-posts', '/saved', '/settings'];
        const currentPath = window.location.pathname;
        
        if (protectedRoutes.some(route => currentPath.includes(route))) {
            this.requireAuth();
        }
    }

    async requireAuth() {
        if (!this.currentUser) {
            this.showLoginModal();
            throw new Error('Authentication required');
        }
    }

    async handleLogin(form) {
        const submitBtn = form.querySelector('#loginSubmit');
        
        try {
            this.setLoadingState(submitBtn, true);
            
            const credentials = {
                email: document.getElementById('loginEmail').value,
                password: document.getElementById('loginPassword').value,
                rememberMe: document.getElementById('rememberMe').checked
            };

            const result = await this.authenticate(credentials);
            await this.loginSuccess(result);
            this.showToast('Welcome back!', 'success');
            
        } catch (error) {
            this.handleAuthError(error, 'login');
        } finally {
            this.setLoadingState(submitBtn, false);
        }
    }

    async handleSignup(form) {
        const submitBtn = form.querySelector('#signupSubmit');
        
        try {
            this.setLoadingState(submitBtn, true);
            
            const userData = {
                firstName: document.getElementById('signupFirstName').value,
                lastName: document.getElementById('signupLastName').value,
                email: document.getElementById('signupEmail').value,
                password: document.getElementById('signupPassword').value,
                acceptTerms: document.getElementById('acceptTerms').checked,
                newsletterOptIn: document.getElementById('newsletterOptIn').checked
            };

            if (userData.password !== document.getElementById('signupConfirmPassword').value) {
                throw new Error('Passwords do not match');
            }

            const result = await this.register(userData);
            await this.loginSuccess(result);
            this.showToast('Account created successfully!', 'success');
            
        } catch (error) {
            this.handleAuthError(error, 'signup');
        } finally {
            this.setLoadingState(submitBtn, false);
        }
    }

    async authenticate(credentials) {
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        const mockUsers = JSON.parse(localStorage.getItem('blog_users') || '[]');
        const user = mockUsers.find(u => u.email === credentials.email && u.password === credentials.password);
        
        if (!user) throw new Error('Invalid email or password');

        return {
            user: {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                avatar: user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.firstName + ' ' + user.lastName)}&background=6366f1&color=fff`
            },
            token: 'mock_jwt_token_' + Date.now(),
            refreshToken: 'mock_refresh_token_' + Date.now()
        };
    }

    async register(userData) {
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const mockUsers = JSON.parse(localStorage.getItem('blog_users') || '[]');
        if (mockUsers.find(u => u.email === userData.email)) {
            throw new Error('User with this email already exists');
        }

        const newUser = {
            id: 'user_' + Date.now(),
            ...userData,
            createdAt: new Date().toISOString(),
            role: 'member',
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.firstName + ' ' + userData.lastName)}&background=6366f1&color=fff`
        };

        mockUsers.push(newUser);
        localStorage.setItem('blog_users', JSON.stringify(mockUsers));

        return {
            user: {
                id: newUser.id,
                firstName: newUser.firstName,
                lastName: newUser.lastName,
                email: newUser.email,
                avatar: newUser.avatar,
                role: newUser.role
            },
            token: 'mock_jwt_token_' + Date.now(),
            refreshToken: 'mock_refresh_token_' + Date.now()
        };
    }

    async handleSocialAuth(provider) {
        try {
            this.showToast(`Connecting with ${provider}...`, 'info');
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            const socialUser = await this.simulateSocialAuth(provider);
            await this.loginSuccess(socialUser);
            this.showToast(`Signed in with ${provider}`, 'success');
            
        } catch (error) {
            this.handleAuthError(error, 'social');
        }
    }

    async simulateSocialAuth(provider) {
        return {
            user: {
                id: 'social_user_' + Date.now(),
                firstName: 'Social',
                lastName: 'User',
                email: `social_${provider}@example.com`,
                avatar: `https://ui-avatars.com/api/?name=Social+User&background=6366f1&color=fff`,
                provider: provider
            },
            token: 'social_token_' + Date.now(),
            refreshToken: 'social_refresh_' + Date.now()
        };
    }

    async loginSuccess(authResult) {
        this.currentUser = authResult.user;
        this.token = authResult.token;
        this.refreshToken = authResult.refreshToken;

        localStorage.setItem('auth_token', this.token);
        localStorage.setItem('refresh_token', this.refreshToken);
        localStorage.setItem('user_data', JSON.stringify(this.currentUser));

        this.updateUIForAuthState();
        this.hideAllAuthModals();
        this.emitAuthChange();
        this.trackEvent('user_login', { userId: this.currentUser.id, method: 'email' });
    }

    async logout() {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user_data');

        this.currentUser = null;
        this.token = null;
        this.refreshToken = null;

        this.updateUIForAuthState();
        this.hideProfileDropdown();
        this.emitAuthChange();
        this.showToast('Signed out successfully', 'info');
        this.trackEvent('user_logout');
    }

    updateUIForAuthState() {
        const authButtons = document.querySelector('.nav-auth');
        const userSection = document.querySelector('.user-section');

        if (this.currentUser) {
            if (authButtons) authButtons.style.display = 'none';
            if (!userSection) {
                this.createUserSection();
            } else {
                this.updateUserSection();
            }
        } else {
            if (authButtons) authButtons.style.display = 'flex';
            if (userSection) userSection.remove();
        }
    }

    createUserSection() {
        const navMenu = document.querySelector('.nav-menu');
        if (!navMenu) return;

        const userSection = document.createElement('li');
        userSection.className = 'user-section';
        userSection.innerHTML = `
            <div class="user-avatar">
                <img src="${this.currentUser.avatar}" alt="${this.currentUser.firstName}">
            </div>
            <div class="user-info">
                <div class="user-name">${this.currentUser.firstName}</div>
            </div>
        `;

       
    }

    updateUserSection() {
        const userAvatar = document.querySelector('.user-avatar img');
        const userName = document.querySelector('.user-name');
        
        if (userAvatar) userAvatar.src = this.currentUser.avatar;
        if (userName) userName.textContent = this.currentUser.firstName;
        this.updateProfileDropdown();
    }

    updateProfileDropdown() {
        const dropdownAvatar = document.getElementById('dropdownAvatar');
        const dropdownName = document.getElementById('dropdownName');
        const dropdownEmail = document.getElementById('dropdownEmail');
        
        if (dropdownAvatar) dropdownAvatar.src = this.currentUser.avatar;
        if (dropdownName) dropdownName.textContent = `${this.currentUser.firstName} ${this.currentUser.lastName}`;
        if (dropdownEmail) dropdownEmail.textContent = this.currentUser.email;
    }

    showLoginModal() {
        this.hideAllAuthModals();
        document.getElementById('loginModal').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    showSignupModal() {
        this.hideAllAuthModals();
        document.getElementById('signupModal').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    hideAuthModal(modalId) {
        document.getElementById(modalId)?.classList.remove('active');
        document.body.style.overflow = '';
    }

    hideAllAuthModals() {
        document.querySelectorAll('.auth-modal').forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.style.overflow = '';
    }

    toggleProfileDropdown() {
        const dropdown = document.getElementById('profileDropdown');
        dropdown.classList.toggle('active');
    }

    hideProfileDropdown() {
        const dropdown = document.getElementById('profileDropdown');
        dropdown.classList.remove('active');
    }

    setLoadingState(button, isLoading) {
        const btnText = button.querySelector('.btn-text');
        const btnLoading = button.querySelector('.btn-loading');
        
        if (isLoading) {
            button.disabled = true;
            btnText.style.opacity = '0';
            btnLoading.style.display = 'flex';
        } else {
            button.disabled = false;
            btnText.style.opacity = '1';
            btnLoading.style.display = 'none';
        }
    }

    togglePasswordVisibility(button) {
        const targetId = button.dataset.target;
        const input = document.getElementById(targetId);
        const icon = button.querySelector('i');
        
        if (input.type === 'password') {
            input.type = 'text';
            icon.className = 'fas fa-eye-slash';
        } else {
            input.type = 'password';
            icon.className = 'fas fa-eye';
        }
    }

    updatePasswordStrength(password) {
        const strengthBar = document.querySelector('.strength-bar');
        const strengthText = document.querySelector('.strength-text');
        
        if (!strengthBar || !strengthText) return;
        
        let strength = 0;
        let color = '#ef4444';
        let text = 'Weak';
        
        if (password.length >= 8) strength += 25;
        if (/[A-Z]/.test(password)) strength += 25;
        if (/[0-9]/.test(password)) strength += 25;
        if (/[^A-Za-z0-9]/.test(password)) strength += 25;
        
        if (strength >= 75) {
            color = '#10b981';
            text = 'Strong';
        } else if (strength >= 50) {
            color = '#f59e0b';
            text = 'Medium';
        }
        
        strengthBar.style.width = strength + '%';
        strengthBar.style.background = color;
        strengthText.textContent = text;
        strengthText.style.color = color;
    }

    handleAuthError(error, type) {
        console.error('Auth error:', error);
        
        let message = error.message || 'An error occurred';
        
        if (message.includes('Invalid email or password')) {
            message = 'Invalid email address or password. Please try again.';
        } else if (message.includes('already exists')) {
            message = 'An account with this email already exists.';
        } else if (message.includes('Passwords do not match')) {
            message = 'Passwords do not match. Please check and try again.';
        }
        
        this.showToast(message, 'error');
    }

    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `auth-toast auth-toast-${type}`;
        toast.innerHTML = `
            <div class="toast-icon">
                <i class="fas fa-${this.getToastIcon(type)}"></i>
            </div>
            <div class="toast-message">${message}</div>
            <button class="toast-close">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => toast.classList.add('show'), 100);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 5000);
        
        toast.querySelector('.toast-close').addEventListener('click', () => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        });
    }

    getToastIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    emitAuthChange() {
        window.dispatchEvent(new CustomEvent('authChange', {
            detail: { user: this.currentUser, isAuthenticated: !!this.currentUser }
        }));
    }

    trackEvent(eventName, data = {}) {
        console.log(`🔐 Auth Event: ${eventName}`, data);
    }

    removeAuthModals() {
        document.querySelectorAll('.auth-modal, .profile-dropdown').forEach(el => el.remove());
    }

    getUser() {
        return this.currentUser;
    }

    isAuthenticated() {
        return !!this.currentUser;
    }

    getToken() {
        return this.token;
    }
}

// Initialize auth manager
const authManager = new AuthManager();

// Add complete auth CSS
const authStyles = `
    .auth-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(10px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
    }

    .auth-modal.active {
        opacity: 1;
        visibility: visible;
    }

    .auth-modal-content {
        background: var(--bg-color);
        border-radius: var(--border-radius-lg);
        width: 90%;
        max-width: 440px;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: var(--shadow-xl);
        position: relative;
        transform: translateY(20px);
        transition: transform 0.3s ease;
    }

    .auth-modal.active .auth-modal-content {
        transform: translateY(0);
    }

    .auth-modal-header {
        padding: 2rem 2rem 1rem;
        text-align: center;
        position: relative;
    }

    .auth-modal-header h2 {
        font-size: 1.75rem;
        font-weight: 700;
        margin-bottom: 0.5rem;
        color: var(--text-color);
    }

    .auth-modal-header p {
        color: var(--text-light);
        margin-bottom: 0;
    }

    .close-auth-modal {
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: none;
        border: none;
        font-size: 1.25rem;
        color: var(--text-light);
        cursor: pointer;
        padding: 0.5rem;
        border-radius: 50%;
        transition: var(--transition);
    }

    .close-auth-modal:hover {
        background: var(--bg-light);
        color: var(--text-color);
    }

    .auth-form {
        padding: 0 2rem;
    }

    .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
    }

    .form-group {
        position: relative;
        margin-bottom: 1.5rem;
    }

    .form-group label {
        display: block;
        margin-bottom: 0.5rem;
        font-weight: 600;
        color: var(--text-color);
    }

    .form-group input {
        width: 100%;
        padding: 1rem 1rem 1rem 3rem;
        border: 2px solid var(--border-color);
        border-radius: var(--border-radius);
        font-size: 1rem;
        transition: var(--transition);
        background: var(--bg-color);
        color: var(--text-color);
    }

    .form-group input:focus {
        outline: none;
        border-color: var(--primary-color);
        box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
    }

    .input-icon {
        position: absolute;
        left: 1rem;
        top: 50%;
        transform: translateY(-50%);
        color: var(--text-light);
        pointer-events: none;
    }

    .toggle-password {
        position: absolute;
        right: 1rem;
        top: 50%;
        transform: translateY(-50%);
        background: none;
        border: none;
        color: var(--text-light);
        cursor: pointer;
        padding: 0.25rem;
    }

    .password-strength {
        margin-top: 0.5rem;
    }

    .strength-bar {
        height: 4px;
        background: #ef4444;
        border-radius: 2px;
        transition: all 0.3s ease;
        width: 0%;
    }

    .strength-text {
        font-size: 0.75rem;
        color: var(--text-light);
        margin-top: 0.25rem;
        display: block;
    }

    .form-options {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
        flex-wrap: wrap;
        gap: 0.5rem;
    }

    .checkbox-container {
        display: flex;
        align-items: center;
        cursor: pointer;
        font-size: 0.875rem;
        color: var(--text-light);
    }

    .checkbox-container input {
        display: none;
    }

    .checkmark {
        width: 18px;
        height: 18px;
        border: 2px solid var(--border-color);
        border-radius: 4px;
        margin-right: 0.5rem;
        position: relative;
        transition: var(--transition);
    }

    .checkbox-container input:checked + .checkmark {
        background: var(--primary-color);
        border-color: var(--primary-color);
    }

    .checkbox-container input:checked + .checkmark::after {
        content: '✓';
        position: absolute;
        color: white;
        font-size: 12px;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
    }

    .forgot-password {
        color: var(--primary-color);
        text-decoration: none;
        font-size: 0.875rem;
        font-weight: 500;
    }

    .btn-block {
        width: 100%;
    }

    .btn-loading {
        display: none;
        align-items: center;
        justify-content: center;
    }

    .spinner {
        width: 20px;
        height: 20px;
        border: 2px solid transparent;
        border-top: 2px solid currentColor;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }

    .auth-divider {
        text-align: center;
        margin: 1.5rem 2rem;
        position: relative;
        color: var(--text-light);
        font-size: 0.875rem;
    }

    .auth-divider::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 0;
        right: 0;
        height: 1px;
        background: var(--border-color);
    }

    .auth-divider span {
        background: var(--bg-color);
        padding: 0 1rem;
        position: relative;
    }

    .social-auth-buttons {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 0.75rem;
        margin: 0 2rem;
    }

    .social-auth-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        padding: 0.75rem;
        border: 2px solid var(--border-color);
        border-radius: var(--border-radius);
        background: var(--bg-color);
        color: var(--text-color);
        cursor: pointer;
        transition: var(--transition);
        font-weight: 500;
    }

    .social-auth-btn:hover {
        border-color: var(--primary-color);
        transform: translateY(-1px);
    }

    .social-auth-btn img {
        width: 16px;
        height: 16px;
    }

    .auth-switch {
        text-align: center;
        padding: 1.5rem 2rem;
        border-top: 1px solid var(--border-color);
        color: var(--text-light);
        font-size: 0.875rem;
    }

    .auth-switch a {
        color: var(--primary-color);
        text-decoration: none;
        font-weight: 600;
    }

    /* User Section */
    .user-section {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        cursor: pointer;
        padding: 0.5rem;
        border-radius: var(--border-radius);
        transition: var(--transition);
    }

    .user-section:hover {
        background: var(--bg-light);
    }

    .user-avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        overflow: hidden;
    }

    .user-avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .user-info {
        display: none;
    }

    @media (min-width: 768px) {
        .user-info {
            display: block;
        }
    }

    /* Profile Dropdown */
    .profile-dropdown {
        position: absolute;
        top: 100%;
        right: 1rem;
        background: var(--bg-color);
        border: 1px solid var(--border-color);
        border-radius: var(--border-radius);
        box-shadow: var(--shadow-xl);
        min-width: 240px;
        z-index: 1000;
        opacity: 0;
        visibility: hidden;
        transform: translateY(-10px);
        transition: all 0.3s ease;
    }

    .profile-dropdown.active {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }

    .dropdown-content {
        padding: 0.5rem 0;
    }

    .dropdown-header {
        padding: 1rem 1.5rem;
        border-bottom: 1px solid var(--border-light);
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }

    .dropdown-header .user-avatar {
        width: 48px;
        height: 48px;
    }

    .user-name {
        font-weight: 600;
        color: var(--text-color);
        margin-bottom: 0.25rem;
    }

    .user-email {
        font-size: 0.875rem;
        color: var(--text-light);
    }

    .dropdown-menu {
        padding: 0.5rem 0;
    }

    .dropdown-item {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.75rem 1.5rem;
        color: var(--text-color);
        text-decoration: none;
        transition: var(--transition);
        border: none;
        background: none;
        width: 100%;
        text-align: left;
        cursor: pointer;
        font-size: 0.875rem;
    }

    .dropdown-item:hover {
        background: var(--bg-light);
        color: var(--primary-color);
    }

    .dropdown-divider {
        height: 1px;
        background: var(--border-light);
        margin: 0.5rem 0;
    }

    /* Auth Toasts */
    .auth-toast {
        position: fixed;
        top: 2rem;
}