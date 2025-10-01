// Modern Posts Management System
class PostsManager {
    constructor() {
        this.posts = [];
        this.currentPage = 1;
        this.postsPerPage = 6;
        this.filter = 'all';
        this.searchQuery = '';
        this.init();
    }

    init() {
        this.loadPosts();
        this.setupFilters();
        this.setupInfiniteScroll();
        console.log('📝 PostsManager initialized');
    }

    async loadPosts() {
        try {
            // Show loading state
            this.showLoading();
            
            // Simulate API call - in real app, this would be fetch('/api/posts')
            const mockPosts = await this.fetchMockPosts();
            this.posts = mockPosts;
            
            this.renderPosts();
            this.hideLoading();
            
        } catch (error) {
            console.error('Error loading posts:', error);
            this.showError('Failed to load posts. Please try again.');
        }
    }

    async fetchMockPosts() {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        return [
            {
                id: 1,
                title: "The Ultimate Guide to SEO in 2024",
                excerpt: "Discover the latest SEO strategies that actually work in today's competitive landscape. Learn about core updates, E-E-A-T, and more.",
                content: "Full post content would go here...",
                category: "SEO",
                tags: ["seo", "search-engines", "ranking"],
                author: {
                    name: "Sarah Chen",
                    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
                    role: "SEO Expert"
                },
                date: "2024-01-15",
                readTime: 12,
                likes: 142,
                comments: 23,
                views: 1542,
                featured: true,
                level: "intermediate",
                image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=400&h=250&fit=crop"
            },
            {
                id: 2,
                title: "How I Made $10,000 in My First Month of Blogging",
                excerpt: "A transparent breakdown of the exact strategies I used to monetize my blog quickly and effectively.",
                content: "Full post content would go here...",
                category: "Monetization",
                tags: ["income", "affiliate", "ads"],
                author: {
                    name: "Mike Johnson",
                    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
                    role: "Full-time Blogger"
                },
                date: "2024-01-12",
                readTime: 8,
                likes: 89,
                comments: 15,
                views: 892,
                featured: true,
                level: "beginner",
                image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop"
            },
            {
                id: 3,
                title: "AI Writing Tools Comparison: ChatGPT vs Claude vs Bard",
                excerpt: "We tested all major AI writing tools to help you choose the best one for your blogging needs.",
                content: "Full post content would go here...",
                category: "AI Tools",
                tags: ["ai", "writing", "productivity"],
                author: {
                    name: "Alex Rivera",
                    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
                    role: "Tech Reviewer"
                },
                date: "2024-01-10",
                readTime: 15,
                likes: 256,
                comments: 42,
                views: 2105,
                featured: false,
                level: "intermediate",
                image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=50&h=50&fit=crop&crop=face"
            },
            {
                id: 4,
                title: "Content Strategy That Actually Converts Readers",
                excerpt: "Learn how to create content that not only ranks but also drives meaningful conversions.",
                content: "Full post content would go here...",
                category: "Content",
                tags: ["strategy", "conversion", "writing"],
                author: {
                    name: "Emily Davis",
                    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
                    role: "Content Strategist"
                },
                date: "2024-01-08",
                readTime: 11,
                likes: 187,
                comments: 18,
                views: 1347,
                featured: true,
                level: "advanced",
                image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop"
            },
            {
                id: 5,
                title: "Building an Email List from 0 to 10,000 Subscribers",
                excerpt: "Step-by-step guide to growing your email list with proven lead magnet strategies.",
                content: "Full post content would go here...",
                category: "Email Marketing",
                tags: ["email", "list-building", "conversion"],
                author: {
                    name: "David Kim",
                    avatar: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=150&h=150&fit=crop&crop=face",
                    role: "Marketing Expert"
                },
                date: "2024-01-05",
                readTime: 14,
                likes: 231,
                comments: 31,
                views: 1876,
                featured: false,
                level: "intermediate",
                image: "https://images.unsplash.com/photo-1506784926709-22f1ec395907?w=400&h=250&fit=crop"
            },
            {
                id: 6,
                title: "Advanced Technical SEO Audit Checklist",
                excerpt: "Comprehensive checklist to perform a thorough technical SEO audit on your blog.",
                content: "Full post content would go here...",
                category: "SEO",
                tags: ["technical-seo", "audit", "advanced"],
                author: {
                    name: "Sarah Chen",
                    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
                    role: "SEO Expert"
                },
                date: "2024-01-03",
                readTime: 18,
                likes: 176,
                comments: 12,
                views: 1254,
                featured: false,
                level: "advanced",
                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop"
            }
        ];
    }

    renderPosts() {
        const container = document.getElementById('posts-container');
        if (!container) return;

        const filteredPosts = this.getFilteredPosts();
        const postsToShow = filteredPosts.slice(0, this.currentPage * this.postsPerPage);

        if (postsToShow.length === 0) {
            container.innerHTML = this.getNoPostsHTML();
            return;
        }

        const postsHTML = postsToShow.map(post => this.createPostHTML(post)).join('');
        container.innerHTML = postsHTML;

        // Add event listeners
        this.addPostEventListeners();

        // Update load more button
        this.updateLoadMoreButton(filteredPosts.length);
    }

    getFilteredPosts() {
        let filtered = this.posts;

        // Apply category filter
        if (this.filter !== 'all') {
            filtered = filtered.filter(post => 
                post.level === this.filter || 
                post.category.toLowerCase().includes(this.filter.toLowerCase())
            );
        }

        // Apply search filter
        if (this.searchQuery) {
            const query = this.searchQuery.toLowerCase();
            filtered = filtered.filter(post =>
                post.title.toLowerCase().includes(query) ||
                post.excerpt.toLowerCase().includes(query) ||
                post.tags.some(tag => tag.toLowerCase().includes(query))
            );
        }

        return filtered;
    }

    createPostHTML(post) {
        const timeAgo = this.getTimeAgo(post.date);
        
        return `
            <article class="post-card ${post.featured ? 'featured' : ''}" data-post-id="${post.id}" data-level="${post.level}">
                ${post.featured ? '<div class="featured-badge"><i class="fas fa-star"></i> Featured</div>' : ''}
                
                <div class="post-image">
                    <img src="${post.image}" alt="${post.title}" loading="lazy">
                    <div class="post-overlay">
                        <button class="btn-icon save-post" title="Save post">
                            <i class="far fa-bookmark"></i>
                        </button>
                    </div>
                </div>

                <div class="post-content">
                    <div class="post-header">
                        <span class="post-category">${post.category}</span>
                        <span class="post-date">${timeAgo}</span>
                    </div>
                    
                    <h3 class="post-title">
                        <a href="post.html?id=${post.id}" class="post-link">${post.title}</a>
                    </h3>
                    
                    <p class="post-excerpt">${post.excerpt}</p>
                    
                    <div class="post-meta">
                        <span class="read-time">
                            <i class="fas fa-clock"></i> ${post.readTime} min read
                        </span>
                        <span class="likes" data-likes="${post.likes}">
                            <i class="far fa-heart"></i> ${post.likes}
                        </span>
                        <span class="comments">
                            <i class="far fa-comment"></i> ${post.comments}
                        </span>
                    </div>
                </div>
                
                <div class="post-footer">
                    <div class="author-info">
                        <img src="${post.author.avatar}" alt="${post.author.name}" class="author-avatar">
                        <div class="author-details">
                            <span class="author-name">${post.author.name}</span>
                            <span class="author-role">${post.author.role}</span>
                        </div>
                    </div>
                    
                    <div class="post-actions">
                        <button class="btn-icon share-post" title="Share post">
                            <i class="fas fa-share-alt"></i>
                        </button>
                    </div>
                </div>

                <div class="post-tags">
                    ${post.tags.map(tag => `<span class="tag">#${tag}</span>`).join('')}
                </div>
            </article>
        `;
    }

    getNoPostsHTML() {
        return `
            <div class="no-posts">
                <div class="no-posts-icon">
                    <i class="fas fa-search"></i>
                </div>
                <h3>No posts found</h3>
                <p>Try adjusting your filters or search terms</p>
                <button class="btn btn-primary" onclick="postsManager.clearFilters()">
                    Clear Filters
                </button>
            </div>
        `;
    }

    addPostEventListeners() {
        // Like functionality
        document.querySelectorAll('.likes').forEach(likeBtn => {
            likeBtn.addEventListener('click', (e) => {
                this.handleLike(e.target.closest('.likes'));
            });
        });

        // Save post functionality
        document.querySelectorAll('.save-post').forEach(saveBtn => {
            saveBtn.addEventListener('click', (e) => {
                this.handleSavePost(e.target.closest('.save-post'));
            });
        });

        // Share post functionality
        document.querySelectorAll('.share-post').forEach(shareBtn => {
            shareBtn.addEventListener('click', (e) => {
                this.handleSharePost(e.target.closest('.share-post'));
            });
        });

        // Post link clicks
        document.querySelectorAll('.post-link').forEach(link => {
            link.addEventListener('click', (e) => {
                this.trackPostClick(e.target.closest('.post-card').dataset.postId);
            });
        });
    }

    handleLike(likeElement) {
        const postId = likeElement.closest('.post-card').dataset.postId;
        const heartIcon = likeElement.querySelector('i');
        let currentLikes = parseInt(likeElement.dataset.likes);

        if (likeElement.classList.contains('liked')) {
            // Unlike
            likeElement.classList.remove('liked');
            heartIcon.className = 'far fa-heart';
            currentLikes--;
        } else {
            // Like
            likeElement.classList.add('liked');
            heartIcon.className = 'fas fa-heart';
            currentLikes++;
        }

        likeElement.dataset.likes = currentLikes;
        likeElement.innerHTML = `<i class="${heartIcon.className}"></i> ${currentLikes}`;

        // In real app, send to API
        this.trackEvent('post_liked', { postId, liked: likeElement.classList.contains('liked') });
    }

    handleSavePost(saveBtn) {
        const postId = saveBtn.closest('.post-card').dataset.postId;
        const bookmarkIcon = saveBtn.querySelector('i');

        if (saveBtn.classList.contains('saved')) {
            // Unsaved
            saveBtn.classList.remove('saved');
            bookmarkIcon.className = 'far fa-bookmark';
            this.showToast('Post removed from saved items');
        } else {
            // Saved
            saveBtn.classList.add('saved');
            bookmarkIcon.className = 'fas fa-bookmark';
            this.showToast('Post saved for later');
        }

        this.trackEvent('post_saved', { postId, saved: saveBtn.classList.contains('saved') });
    }

    handleSharePost(shareBtn) {
        const postId = shareBtn.closest('.post-card').dataset.postId;
        const post = this.posts.find(p => p.id == postId);
        
        if (navigator.share) {
            navigator.share({
                title: post.title,
                text: post.excerpt,
                url: `${window.location.origin}/post.html?id=${postId}`
            });
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(`${window.location.origin}/post.html?id=${postId}`);
            this.showToast('Link copied to clipboard!');
        }

        this.trackEvent('post_shared', { postId });
    }

    setupFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const filter = e.target.dataset.filter;
                this.applyFilter(filter);
                
                // Update active state
                filterButtons.forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');
            });
        });
    }

    applyFilter(filter) {
        this.filter = filter;
        this.currentPage = 1;
        this.renderPosts();
        this.trackEvent('filter_applied', { filter });
    }

    setupInfiniteScroll() {
        const loadMoreBtn = document.getElementById('load-more');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => {
                this.loadMorePosts();
            });
        }

        // Alternative: Auto-load on scroll
        window.addEventListener('scroll', () => {
            this.handleInfiniteScroll();
        });
    }

    loadMorePosts() {
        this.currentPage++;
        this.renderPosts();
    }

    handleInfiniteScroll() {
        const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
        
        if (scrollTop + clientHeight >= scrollHeight - 500) {
            this.loadMorePosts();
        }
    }

    updateLoadMoreButton(totalPosts) {
        const loadMoreBtn = document.getElementById('load-more');
        if (!loadMoreBtn) return;

        const remainingPosts = totalPosts - (this.currentPage * this.postsPerPage);
        
        if (remainingPosts <= 0) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'block';
            loadMoreBtn.textContent = `Load More (${remainingPosts} remaining)`;
        }
    }

    clearFilters() {
        this.filter = 'all';
        this.searchQuery = '';
        this.currentPage = 1;
        
        // Reset UI
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');
        
        document.getElementById('search-input').value = '';
        
        this.renderPosts();
    }

    searchPosts(query) {
        this.searchQuery = query;
        this.currentPage = 1;
        this.renderPosts();
        this.trackEvent('posts_searched', { query });
    }

    getTimeAgo(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) return 'Yesterday';
        if (diffDays < 7) return `${diffDays} days ago`;
        if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
        return `${Math.floor(diffDays / 30)} months ago`;
    }

    showLoading() {
        const container = document.getElementById('posts-container');
        if (container) {
            container.innerHTML = `
                <div class="loading-posts">
                    <div class="loading-spinner"></div>
                    <p>Loading awesome content...</p>
                </div>
            `;
        }
    }

    hideLoading() {
        const loading = document.querySelector('.loading-posts');
        if (loading) {
            loading.remove();
        }
    }

    showError(message) {
        const container = document.getElementById('posts-container');
        if (container) {
            container.innerHTML = `
                <div class="error-state">
                    <i class="fas fa-exclamation-triangle"></i>
                    <h3>Oops! Something went wrong</h3>
                    <p>${message}</p>
                    <button class="btn btn-primary" onclick="postsManager.loadPosts()">
                        Try Again
                    </button>
                </div>
            `;
        }
    }

    showToast(message) {
        // Create toast element
        const toast = document.createElement('div');
        toast.className = 'toast-message';
        toast.textContent = message;
        
        // Add to page
        document.body.appendChild(toast);
        
        // Animate in
        setTimeout(() => toast.classList.add('show'), 100);
        
        // Remove after delay
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    trackPostClick(postId) {
        this.trackEvent('post_clicked', { postId });
    }

    trackEvent(eventName, data) {
        // In real app, send to analytics service
        console.log(`📊 Posts Event: ${eventName}`, data);
    }
}

// Initialize posts manager
const postsManager = new PostsManager();

// Add CSS for new components
const postsStyles = `
    .post-card.featured {
        border: 2px solid var(--primary-color);
    }

    .featured-badge {
        position: absolute;
        top: 1rem;
        left: 1rem;
        background: var(--gradient);
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 50px;
        font-size: 0.75rem;
        font-weight: 600;
        z-index: 2;
    }

    .post-image {
        position: relative;
        height: 200px;
        overflow: hidden;
    }

    .post-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.3s ease;
    }

    .post-card:hover .post-image img {
        transform: scale(1.05);
    }

    .post-overlay {
        position: absolute;
        top: 0.5rem;
        right: 0.5rem;
        opacity: 0;
        transition: opacity 0.3s ease;
    }

    .post-card:hover .post-overlay {
        opacity: 1;
    }

    .btn-icon {
        background: rgba(255,255,255,0.9);
        border: none;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.3s ease;
        backdrop-filter: blur(10px);
    }

    .btn-icon:hover {
        background: white;
        transform: scale(1.1);
    }

    .liked {
        color: #ec4899 !important;
    }

    .saved {
        color: #f59e0b !important;
    }

    .post-tags {
        padding: 1rem 1.5rem;
        border-top: 1px solid var(--border-light);
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
    }

    .tag {
        background: var(--bg-light);
        color: var(--text-light);
        padding: 0.25rem 0.75rem;
        border-radius: 50px;
        font-size: 0.75rem;
        font-weight: 500;
    }

    .author-details {
        display: flex;
        flex-direction: column;
    }

    .author-role {
        font-size: 0.75rem;
        color: var(--text-lighter);
    }

    .loading-posts {
        text-align: center;
        padding: 3rem;
        color: var(--text-light);
    }

    .loading-spinner {
        width: 40px;
        height: 40px;
        border: 3px solid var(--border-light);
        border-top: 3px solid var(--primary-color);
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto 1rem;
    }

    .error-state {
        text-align: center;
        padding: 3rem;
        color: var(--text-light);
    }

    .error-state i {
        font-size: 3rem;
        color: #ef4444;
        margin-bottom: 1rem;
    }

    .toast-message {
        position: fixed;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        background: var(--text-color);
        color: var(--bg-color);
        padding: 1rem 2rem;
        border-radius: var(--border-radius);
        box-shadow: var(--shadow-xl);
        z-index: 10000;
        transition: transform 0.3s ease;
    }

    .toast-message.show {
        transform: translateX(-50%) translateY(0);
    }

    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = postsStyles;
document.head.appendChild(styleSheet);