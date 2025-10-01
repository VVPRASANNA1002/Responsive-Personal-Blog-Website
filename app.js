// Modern Blogging Platform - Main Application
class BlogApp {
    constructor() {
        this.currentUser = null;
        this.theme = localStorage.getItem('blog-theme') || 'light';
        this.init();
    }

    init() {
        this.setTheme(this.theme);
        this.initializeComponents();
        this.setupEventListeners();
        this.loadInitialData();
        console.log('🚀 BlogMaster initialized');
    }

    initializeComponents() {
       
        
        // Initialize smooth scrolling
        this.initSmoothScroll();
        
        // Initialize animations
        this.initAnimations();
        
        // Initialize view options
        this.initViewOptions();
    }

    setupEventListeners() {
        // Theme toggle
        document.getElementById('themeToggle')?.addEventListener('click', () => {
            this.toggleTheme();
        });

        // Back to top
        document.getElementById('back-to-top')?.addEventListener('click', () => {
            this.scrollToTop();
        });

        // Scroll event for back to top button
        window.addEventListener('scroll', this.handleScroll.bind(this));

        // Load more posts
        document.getElementById('load-more')?.addEventListener('click', () => {
            this.loadMorePosts();
        });

        // Newsletter form
        document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
            this.handleNewsletterSubmit(e);
        });

        // Watch demo button
        document.getElementById('watchDemo')?.addEventListener('click', () => {
            this.showDemoModal();
        });
    }

    initDarkMode() {
        const toggleBtn = document.getElementById('dark-mode-toggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => this.toggleTheme());
        }
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        this.setTheme(this.theme);
        localStorage.setItem('blog-theme', this.theme);
        
        // Show theme change animation
        this.showThemeTransition();
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        const icon = document.querySelector('#dark-mode-toggle i');
        if (icon) {
            icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    }

    showThemeTransition() {
        const transition = document.createElement('div');
        transition.style.cssText = `
            position: fixed;
            top: 0; left: 0;
            width: 100%; height: 100%;
            background: var(--gradient);
            z-index: 9999;
            opacity: 0;
            animation: themeTransition 0.6s ease-out;
        `;
        
        document.body.appendChild(transition);
        
        setTimeout(() => {
            document.body.removeChild(transition);
        }, 600);
    }

    initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    initAnimations() {
        // Intersection Observer for scroll animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, { threshold: 0.1 });

        // Observe elements for animation
        document.querySelectorAll('.post-card, .category-card, .stat').forEach(el => {
            observer.observe(el);
        });
    }

    initViewOptions() {
        const viewOptions = document.querySelectorAll('.view-option');
        const postsGrid = document.getElementById('trending-posts');

        viewOptions.forEach(option => {
            option.addEventListener('click', () => {
                const view = option.dataset.view;
                
                // Update active state
                viewOptions.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');
                
                // Update view
                if (postsGrid) {
                    postsGrid.className = `posts-grid view-${view}`;
                }
            });
        });
    }

    handleScroll() {
        const backToTop = document.getElementById('back-to-top');
        if (backToTop) {
            if (window.scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }
    }

    scrollToTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async loadInitialData() {
        try {
            // Load trending posts
            await this.loadTrendingPosts();
            
            // Load featured posts
            await this.loadFeaturedPosts();
            
            // Initialize search
            this.initSearch();
            
        } catch (error) {
            console.error('Error loading initial data:', error);
        }
    }

    async loadTrendingPosts() {
        // Simulate API call
        const trendingPosts = [
            {
                id: 1,
                title: "How I Grew My Blog to 100K Monthly Visitors in 6 Months",
                excerpt: "Discover the exact strategies I used to rapidly grow my blog audience using SEO and content marketing.",
                category: "Growth",
                date: "2 days ago",
                readTime: "8 min read",
                likes: 142,
                isTrending: true,
                level: "beginner"
            },
            {
                id: 2,
                title: "AI Writing Tools That Actually Save Time (2024 Review)",
                excerpt: "After testing 15+ AI writing tools, here are the ones that actually deliver quality content.",
                category: "AI Tools",
                date: "1 day ago",
                readTime: "12 min read",
                likes: 89,
                isTrending: true,
                level: "intermediate"
            },
            {
                id: 3,
                title: "From $0 to $10K/month: My Blog Monetization Journey",
                excerpt: "Step-by-step breakdown of how I turned my passion for writing into a full-time income.",
                category: "Monetization",
                date: "3 days ago",
                readTime: "15 min read",
                likes: 256,
                isTrending: true,
                level: "advanced"
            }
        ];

        this.renderPosts(trendingPosts, 'trending-posts');
    }

    async loadFeaturedPosts() {
        // In a real app, this would be an API call
        const featuredPosts = [
            {
                id: 4,
                title: "The Complete SEO Checklist for New Bloggers",
                excerpt: "Everything you need to optimize your blog for search engines from day one.",
                category: "SEO",
                date: "1 week ago",
                readTime: "10 min read",
                likes: 324,
                level: "beginner"
            },
            {
                id: 5,
                title: "Content Strategy That Converts: A Data-Driven Approach",
                excerpt: "Learn how to create content that not only ranks but also drives conversions.",
                category: "Content",
                date: "5 days ago",
                readTime: "14 min read",
                likes: 187,
                level: "intermediate"
            },
            {
                id: 6,
                title: "Advanced Link Building Strategies That Work in 2024",
                excerpt: "Move beyond basic guest posting with these proven link acquisition techniques.",
                category: "SEO",
                date: "2 weeks ago",
                readTime: "18 min read",
                likes: 231,
                level: "advanced"
            }
        ];

        this.renderPosts(featuredPosts, 'posts-container');
    }

    renderPosts(posts, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const postsHTML = posts.map(post => `
            <article class="post-card ${post.isTrending ? 'trending' : ''}" data-level="${post.level}">
                ${post.isTrending ? '<div class="trending-badge"><i class="fas fa-fire"></i> Trending</div>' : ''}
                
                <div class="post-header">
                    <span class="post-category">${post.category}</span>
                    <span class="post-date">${post.date}</span>
                </div>
                
                <div class="post-content">
                    <h3 class="post-title">${post.title}</h3>
                    <p class="post-excerpt">${post.excerpt}</p>
                    
                    <div class="post-meta">
                        <span class="read-time">${post.readTime}</span>
                        <span class="likes"><i class="fas fa-heart"></i> ${post.likes}</span>
                    </div>
                </div>
                
                <div class="post-footer">
                    <div class="author-info">
                        <div class="author-avatar">
                            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" alt="Author">
                        </div>
                        <span class="author-name">Jane Smith</span>
                    </div>
                    <button class="btn-link read-more" data-post="${post.id}">
                        Read More <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            </article>
        `).join('');

        container.innerHTML = postsHTML;
        
        // Add event listeners to read more buttons
        this.addPostInteractions();
    }

    addPostInteractions() {
        // Read more buttons
        document.querySelectorAll('.read-more').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const postId = e.target.closest('.read-more').dataset.post;
                this.viewPost(postId);
            });
        });

        // Like buttons
        document.querySelectorAll('.likes').forEach(like => {
            like.addEventListener('click', (e) => {
                this.toggleLike(e.target.closest('.likes'));
            });
        });
    }

    viewPost(postId) {
        // In a real app, this would navigate to the post page
        console.log(`Viewing post ${postId}`);
        // window.location.href = `post.html?id=${postId}`;
    }

    toggleLike(likeElement) {
        likeElement.classList.toggle('liked');
        const icon = likeElement.querySelector('i');
        const currentLikes = parseInt(likeElement.textContent);
        
        if (likeElement.classList.contains('liked')) {
            icon.className = 'fas fa-heart';
            likeElement.textContent = ` ${currentLikes + 1}`;
        } else {
            icon.className = 'far fa-heart';
            likeElement.textContent = ` ${currentLikes - 1}`;
        }
        
        likeElement.prepend(icon);
    }

    loadMorePosts() {
        const loadBtn = document.getElementById('load-more');
        loadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
        loadBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Add more posts here
            loadBtn.innerHTML = '<i class="fas fa-check"></i> No More Posts';
            loadBtn.disabled = true;
        }, 1500);
    }

    handleNewsletterSubmit(e) {
        e.preventDefault();
        const form = e.target;
        const email = form.querySelector('input[type="email"]').value;
        
        // Simulate API call
        form.innerHTML = '<div class="success-message"><i class="fas fa-check-circle"></i> Success! Check your email to confirm.</div>';
        
        // Track conversion
        this.trackEvent('newsletter_signup', { email });
    }

    showDemoModal() {
        // Show a demo video modal
        alert('🎬 Demo video would play here!');
        this.trackEvent('watch_demo_clicked');
    }

    initSearch() {
        const searchInput = document.getElementById('search-input');
        const searchBtn = document.getElementById('search-btn');

        if (searchInput && searchBtn) {
            searchBtn.addEventListener('click', () => this.performSearch());
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.performSearch();
            });
        }
    }

    performSearch() {
        const query = document.getElementById('search-input').value.trim();
        if (query) {
            // In a real app, this would navigate to search results
            console.log(`Searching for: ${query}`);
            this.trackEvent('search_performed', { query });
        }
    }

    trackEvent(eventName, data = {}) {
        // In a real app, this would send to analytics
        console.log(`📊 Event: ${eventName}`, data);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.blogApp = new BlogApp();
});

// Add CSS for theme transition
const style = document.createElement('style');
style.textContent = `
    @keyframes themeTransition {
        0% { opacity: 0; transform: scale(1); }
        50% { opacity: 0.1; transform: scale(1.1); }
        100% { opacity: 0; transform: scale(1.2); }
    }
    
    .liked {
        color: var(--secondary-color) !important;
    }
    
    .success-message {
        color: #10b981;
        text-align: center;
        padding: 1rem;
    }
    
    .trending-badge {
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: var(--gradient);
        color: white;
        padding: 0.25rem 0.75rem;
        border-radius: 50px;
        font-size: 0.75rem;
        font-weight: 600;
        z-index: 2;
    }
`;
document.head.appendChild(style);