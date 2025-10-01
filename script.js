console.log('Blog script loaded');

class BlogApp {
    constructor() {
        this.posts = [];
        this.filteredPosts = [];
        this.currentFilter = 'all';
        this.init();
    }

    async init() {
        await this.loadPosts();
        this.renderPosts();
        this.setupEventListeners();
        this.hideLoading();
    }

    async loadPosts() {
        try {
            console.log('Loading posts from JSON...');
            const response = await fetch('posts.json');
            
            if (!response.ok) {
                throw new Error('Failed to load posts.json');
            }
            
            const data = await response.json();
            this.posts = data.posts;
            this.filteredPosts = [...this.posts];
            console.log('Posts loaded successfully:', this.posts.length);
            
        } catch (error) {
            console.error('Error loading posts:', error);
            this.showError('Failed to load posts. Please check if posts.json exists.');
        }
    }

    renderPosts() {
        const container = document.getElementById('posts-container');
        
        if (!container) {
            console.error('Posts container not found!');
            return;
        }

        if (this.filteredPosts.length === 0) {
            this.showNoPosts();
            container.innerHTML = '';
            return;
        }

        this.hideNoPosts();
        
        container.innerHTML = this.filteredPosts.map(post => `
            <article class="post-card" data-category="${post.category}">
                <div class="post-image">
                    <img src="${post.imageUrl}" alt="${post.title}">
                </div>
                <div class="post-content">
                    <div class="post-meta">
                        <span class="post-category">${post.category}</span>
                        <span class="post-date">${this.formatDate(post.date)} • ${post.readTime}</span>
                    </div>
                    <h3 class="post-title">${post.title}</h3>
                    <p class="post-excerpt">${post.excerpt}</p>
                    <div class="post-tags">
                        ${post.tags.map(tag => `<span class="post-tag">#${tag}</span>`).join('')}
                    </div>
                    <div class="post-footer">
                        <span class="post-author">By ${post.author}</span>
                        <div class="post-actions">
                            <a href="post.html?id=${post.id}" class="btn btn-outline">Read More</a>
                        </div>
                    </div>
                </div>
            </article>
        `).join('');
    }

    formatDate(dateString) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }

    setupEventListeners() {
        // Category filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleFilter(e.target.dataset.filter);
            });
        });

        // Mobile navigation
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (navToggle) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
            });
        }

        // Close mobile menu on link click
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });

        // Back to top button
        const backToTopButton = document.getElementById('back-to-top');
        if (backToTopButton) {
            window.addEventListener('scroll', () => {
                if (window.pageYOffset > 300) {
                    backToTopButton.classList.add('show');
                } else {
                    backToTopButton.classList.remove('show');
                }
            });

            backToTopButton.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }

    handleFilter(category) {
        // Update active filter button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === category);
        });

        this.currentFilter = category;
        
        if (category === 'all') {
            this.filteredPosts = [...this.posts];
        } else {
            this.filteredPosts = this.posts.filter(post => post.category === category);
        }
        
        this.renderPosts();
    }

    hideLoading() {
        const loading = document.getElementById('loading');
        if (loading) {
            loading.style.display = 'none';
        }
    }

    showNoPosts() {
        const noPosts = document.getElementById('no-posts');
        if (noPosts) {
            noPosts.classList.remove('hidden');
        }
    }

    hideNoPosts() {
        const noPosts = document.getElementById('no-posts');
        if (noPosts) {
            noPosts.classList.add('hidden');
        }
    }

    showError(message) {
        const container = document.getElementById('posts-container');
        if (container) {
            container.innerHTML = `
                <div class="error-message">
                    <i class="fas fa-exclamation-triangle"></i>
                    <h3>Error</h3>
                    <p>${message}</p>
                    <button onclick="location.reload()" class="btn btn-primary">Try Again</button>
                </div>
            `;
        }
        this.hideLoading();
    }
}

// Search functionality
class Search {
    constructor(blogApp) {
        this.blogApp = blogApp;
        this.setupSearch();
    }

    setupSearch() {
        const searchInput = document.getElementById('search-input');
        const searchBtn = document.getElementById('search-btn');

        if (searchInput && searchBtn) {
            searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });

            searchBtn.addEventListener('click', () => {
                this.handleSearch(searchInput.value);
            });

            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleSearch(searchInput.value);
                }
            });
        }
    }

    handleSearch(query) {
        if (!query.trim()) {
            // Reset to current filter
            if (this.blogApp.currentFilter === 'all') {
                this.blogApp.filteredPosts = [...this.blogApp.posts];
            } else {
                this.blogApp.filteredPosts = this.blogApp.posts.filter(
                    post => post.category === this.blogApp.currentFilter
                );
            }
        } else {
            // Search through posts
            const lowerQuery = query.toLowerCase();
            this.blogApp.filteredPosts = this.blogApp.posts.filter(post =>
                post.title.toLowerCase().includes(lowerQuery) ||
                post.excerpt.toLowerCase().includes(lowerQuery) ||
                post.tags.some(tag => tag.toLowerCase().includes(lowerQuery)) ||
                post.author.toLowerCase().includes(lowerQuery)
            );
        }
        
        this.blogApp.renderPosts();
    }
}

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    console.log('Initializing blog app...');
    const blogApp = new BlogApp();
    window.blogApp = blogApp; // Make available globally
    window.search = new Search(blogApp);
});