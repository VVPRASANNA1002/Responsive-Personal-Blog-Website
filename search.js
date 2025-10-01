// Modern Search System with Advanced Features
class SearchManager {
    constructor() {
        this.searchIndex = [];
        this.searchResults = [];
        this.isSearching = false;
        this.init();
    }

    init() {
        this.buildSearchIndex();
        this.setupSearchListeners();
        this.setupSearchUI();
        console.log('🔍 SearchManager initialized');
    }

    buildSearchIndex() {
        // In a real app, this would come from an API
        this.searchIndex = [
            { id: 1, type: 'post', title: 'SEO Guide', content: 'search engine optimization', category: 'SEO', tags: ['seo', 'search'] },
            { id: 2, type: 'post', title: 'Monetization Strategies', content: 'make money blogging', category: 'Monetization', tags: ['income', 'money'] },
            { id: 3, type: 'post', title: 'AI Writing Tools', content: 'artificial intelligence content creation', category: 'AI Tools', tags: ['ai', 'writing'] },
            { id: 4, type: 'category', title: 'Content Writing', description: 'Learn content creation' },
            { id: 5, type: 'author', name: 'Sarah Chen', bio: 'SEO expert' }
        ];
    }

    setupSearchListeners() {
        const searchInput = document.getElementById('search-input');
        const searchBtn = document.getElementById('search-btn');

        if (searchInput) {
            // Real-time search
            searchInput.addEventListener('input', (e) => {
                this.handleSearchInput(e.target.value);
            });

            // Enter key
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.performSearch(e.target.value);
                }
            });
        }

        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                this.performSearch(searchInput.value);
            });
        }

        // Close search on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeSearch();
            }
        });
    }

    setupSearchUI() {
        // Create search results dropdown
        this.createSearchResultsContainer();
    }

    createSearchResultsContainer() {
        const existingContainer = document.getElementById('search-results');
        if (existingContainer) return;

        const container = document.createElement('div');
        container.id = 'search-results';
        container.className = 'search-results-container';
        
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.parentNode.appendChild(container);
        }
    }

    handleSearchInput(query) {
        if (query.length < 2) {
            this.hideSearchResults();
            return;
        }

        // Debounce search
        clearTimeout(this.searchTimeout);
        this.searchTimeout = setTimeout(() => {
            this.showQuickResults(query);
        }, 300);
    }

    showQuickResults(query) {
        const results = this.quickSearch(query);
        this.displayQuickResults(results, query);
    }

    quickSearch(query) {
        const searchTerm = query.toLowerCase();
        
        return this.searchIndex.filter(item => {
            const searchableText = [
                item.title,
                item.content,
                item.description,
                item.bio,
                ...(item.tags || [])
            ].join(' ').toLowerCase();

            return searchableText.includes(searchTerm);
        }).slice(0, 5); // Limit to 5 quick results
    }

    displayQuickResults(results, query) {
        const container = document.getElementById('search-results');
        if (!container) return;

        if (results.length === 0) {
            container.innerHTML = `
                <div class="search-result-item no-results">
                    <i class="fas fa-search"></i>
                    <span>No results for "${query}"</span>
                </div>
            `;
        } else {
            const resultsHTML = results.map(result => this.createQuickResultHTML(result)).join('');
            container.innerHTML = resultsHTML;
        }

        container.classList.add('active');
    }

    createQuickResultHTML(result) {
        const icon = this.getResultIcon(result.type);
        
        return `
            <div class="search-result-item" data-id="${result.id}" data-type="${result.type}">
                <div class="result-icon">${icon}</div>
                <div class="result-content">
                    <div class="result-title">${result.title || result.name}</div>
                    <div class="result-meta">${this.getResultMeta(result)}</div>
                </div>
                <div class="result-action">
                    <i class="fas fa-chevron-right"></i>
                </div>
            </div>
        `;
    }

    getResultIcon(type) {
        const icons = {
            post: '<i class="fas fa-file-alt"></i>',
            category: '<i class="fas fa-folder"></i>',
            author: '<i class="fas fa-user"></i>',
            tag: '<i class="fas fa-tag"></i>'
        };
        return icons[type] || '<i class="fas fa-search"></i>';
    }

    getResultMeta(result) {
        switch (result.type) {
            case 'post':
                return `Post • ${result.category}`;
            case 'category':
                return 'Category';
            case 'author':
                return 'Author';
            default:
                return 'Result';
        }
    }

    async performSearch(query) {
        if (!query.trim()) {
            this.showEmptyState();
            return;
        }

        this.isSearching = true;
        this.showSearchingState();

        try {
            // Simulate API search
            const results = await this.apiSearch(query);
            this.searchResults = results;
            this.displayFullSearchResults(results, query);
            
            this.trackSearch(query, results.length);
            
        } catch (error) {
            console.error('Search error:', error);
            this.showSearchError();
        } finally {
            this.isSearching = false;
        }
    }

    async apiSearch(query) {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Mock results - in real app, this would be from your backend
        return [
            {
                id: 1,
                type: 'post',
                title: 'Advanced SEO Techniques for 2024',
                excerpt: 'Learn the latest SEO strategies that will dominate search results this year.',
                category: 'SEO',
                date: '2024-01-15',
                relevance: 0.95
            },
            {
                id: 2,
                type: 'post', 
                title: 'SEO for Beginners: Getting Started Guide',
                excerpt: 'Complete beginner-friendly guide to understanding and implementing SEO.',
                category: 'SEO',
                date: '2024-01-10',
                relevance: 0.87
            },
            {
                id: 3,
                type: 'category',
                title: 'SEO Category',
                description: 'All posts about search engine optimization',
                postCount: 24,
                relevance: 0.76
            }
        ];
    }

    displayFullSearchResults(results, query) {
        this.hideSearchResults(); // Hide quick results
        
        // Create or update search results page
        this.showSearchResultsPage(results, query);
    }

    showSearchResultsPage(results, query) {
        // In a single-page app, you'd update the main content
        // For now, we'll create a modal-like overlay
        
        const resultsHTML = `
            <div class="search-results-page">
                <div class="search-results-header">
                    <button class="btn-back" onclick="searchManager.closeSearch()">
                        <i class="fas fa-arrow-left"></i>
                    </button>
                    <h2>Search Results</h2>
                    <div class="search-query">"${query}"</div>
                </div>
                
                <div class="search-results-stats">
                    Found ${results.length} results in ${this.getSearchTime()}s
                </div>
                
                <div class="search-results-list">
                    ${results.map(result => this.createFullResultHTML(result)).join('')}
                </div>
                
                ${results.length === 0 ? this.getNoResultsHTML(query) : ''}
            </div>
        `;

        // Create overlay
        this.createSearchOverlay(resultsHTML);
    }

    createFullResultHTML(result) {
        return `
            <div class="full-search-result" data-id="${result.id}" data-type="${result.type}">
                <div class="result-type-badge">${result.type}</div>
                <h3 class="result-title">${result.title}</h3>
                <p class="result-excerpt">${result.excerpt || result.description}</p>
                <div class="result-meta">
                    ${result.category ? `<span class="result-category">${result.category}</span>` : ''}
                    ${result.date ? `<span class="result-date">${this.formatDate(result.date)}</span>` : ''}
                    ${result.postCount ? `<span class="result-count">${result.postCount} posts</span>` : ''}
                </div>
            </div>
        `;
    }

    getNoResultsHTML(query) {
        return `
            <div class="no-results-state">
                <div class="no-results-icon">
                    <i class="fas fa-search"></i>
                </div>
                <h3>No results found</h3>
                <p>We couldn't find any results for "${query}"</p>
                <div class="suggestions">
                    <strong>Suggestions:</strong>
                    <ul>
                        <li>Try different keywords</li>
                        <li>Check your spelling</li>
                        <li>Search more generally</li>
                    </ul>
                </div>
            </div>
        `;
    }

    createSearchOverlay(content) {
        // Remove existing overlay
        this.removeSearchOverlay();

        const overlay = document.createElement('div');
        overlay.id = 'search-overlay';
        overlay.className = 'search-overlay';
        overlay.innerHTML = content;

        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden'; // Prevent scrolling

        // Add event listeners
        this.addSearchOverlayListeners(overlay);
    }

    addSearchOverlayListeners(overlay) {
        // Close on backdrop click
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                this.closeSearch();
            }
        });

        // Close on escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                this.closeSearch();
            }
        };
        document.addEventListener('keydown', escapeHandler);
        
        // Store handler for cleanup
        this.escapeHandler = escapeHandler;
    }

    removeSearchOverlay() {
        const existingOverlay = document.getElementById('search-overlay');
        if (existingOverlay) {
            existingOverlay.remove();
        }
        
        if (this.escapeHandler) {
            document.removeEventListener('keydown', this.escapeHandler);
        }
        
        document.body.style.overflow = ''; // Restore scrolling
    }

    closeSearch() {
        this.hideSearchResults();
        this.removeSearchOverlay();
        
        // Clear search input
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.value = '';
        }
    }

    hideSearchResults() {
        const container = document.getElementById('search-results');
        if (container) {
            container.classList.remove('active');
        }
    }

    showSearchingState() {
        const container = document.getElementById('search-results');
        if (container) {
            container.innerHTML = `
                <div class="search-result-item searching">
                    <div class="loading-spinner-small"></div>
                    <span>Searching...</span>
                </div>
            `;
            container.classList.add('active');
        }
    }

    showEmptyState() {
        // Handle empty search query
        this.hideSearchResults();
    }

    showSearchError() {
        const container = document.getElementById('search-results');
        if (container) {
            container.innerHTML = `
                <div class="search-result-item error">
                    <i class="fas fa-exclamation-triangle"></i>
                    <span>Search failed. Please try again.</span>
                </div>
            `;
            container.classList.add('active');
        }
    }

    getSearchTime() {
        return (Math.random() * 0.5 + 0.3).toFixed(2); // Mock search time
    }

    formatDate(dateString) {
        return new Date(dateString).toLocaleDateString();
    }

    trackSearch(query, resultCount) {
        // Analytics tracking
        console.log(`🔍 Search tracked: "${query}" - ${resultCount} results`);
        
        // In real app:
        // gtag('event', 'search', { search_term: query });
    }
}

// Initialize search manager
const searchManager = new SearchManager();

// Add search-specific CSS
const searchStyles = `
    .search-results-container {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: var(--bg-color);
        border: 1px solid var(--border-color);
        border-radius: var(--border-radius);
        box-shadow: var(--shadow-xl);
        max-height: 400px;
        overflow-y: auto;
        z-index: 1000;
        opacity: 0;
        visibility: hidden;
        transform: translateY(-10px);
        transition: all 0.3s ease;
    }

    .search-results-container.active {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }

    .search-result-item {
        display: flex;
        align-items: center;
        padding: 1rem;
        border-bottom: 1px solid var(--border-light);
        cursor: pointer;
        transition: background-color 0.2s ease;
    }

    .search-result-item:last-child {
        border-bottom: none;
    }

    .search-result-item:hover {
        background: var(--bg-light);
    }

    .result-icon {
        width: 40px;
        height: 40px;
        background: var(--bg-light);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 1rem;
        color: var(--primary-color);
    }

    .result-content {
        flex: 1;
    }

    .result-title {
        font-weight: 600;
        color: var(--text-color);
        margin-bottom: 0.25rem;
    }

    .result-meta {
        font-size: 0.875rem;
        color: var(--text-light);
    }

    .result-action {
        color: var(--text-lighter);
    }

    .search-result-item.searching,
    .search-result-item.error,
    .search-result-item.no-results {
        justify-content: center;
        text-align: center;
        color: var(--text-light);
    }

    .loading-spinner-small {
        width: 20px;
        height: 20px;
        border: 2px solid var(--border-light);
        border-top: 2px solid var(--primary-color);
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin-right: 0.5rem;
    }

    /* Search Overlay */
    .search-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(5px);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 2rem;
    }

    .search-results-page {
        background: var(--bg-color);
        border-radius: var(--border-radius-lg);
        width: 100%;
        max-width: 800px;
        max-height: 80vh;
        overflow-y: auto;
        box-shadow: var(--shadow-xl);
    }

    .search-results-header {
        padding: 2rem;
        border-bottom: 1px solid var(--border-light);
        display: flex;
        align-items: center;
        gap: 1rem;
    }

    .btn-back {
        background: none;
        border: none;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background-color 0.2s ease;
    }

    .btn-back:hover {
        background: var(--bg-light);
    }

    .search-results-header h2 {
        margin: 0;
        flex: 1;
    }

    .search-query {
        color: var(--primary-color);
        font-weight: 600;
    }

    .search-results-stats {
        padding: 1rem 2rem;
        background: var(--bg-light);
        color: var(--text-light);
        font-size: 0.875rem;
    }

    .search-results-list {
        padding: 1rem;
    }

    .full-search-result {
        padding: 1.5rem;
        border: 1px solid var(--border-light);
        border-radius: var(--border-radius);
        margin-bottom: 1rem;
        transition: all 0.2s ease;
        cursor: pointer;
    }

    .full-search-result:hover {
        border-color: var(--primary-color);
        transform: translateY(-2px);
        box-shadow: var(--shadow);
    }

    .result-type-badge {
        display: inline-block;
        background: var(--primary-color);
        color: white;
        padding: 0.25rem 0.75rem;
        border-radius: 50px;
        font-size: 0.75rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
        text-transform: uppercase;
    }

    .full-search-result .result-title {
        font-size: 1.25rem;
        margin-bottom: 0.5rem;
    }

    .result-excerpt {
        color: var(--text-light);
        margin-bottom: 1rem;
        line-height: 1.5;
    }

    .result-meta {
        display: flex;
        gap: 1rem;
        font-size: 0.875rem;
    }

    .result-category,
    .result-date,
    .result-count {
        background: var(--bg-light);
        padding: 0.25rem 0.75rem;
        border-radius: 50px;
        color: var(--text-light);
    }

    .no-results-state {
        text-align: center;
        padding: 3rem;
        color: var(--text-light);
    }

    .no-results-icon {
        font-size: 3rem;
        margin-bottom: 1rem;
        opacity: 0.5;
    }

    .suggestions {
        margin-top: 2rem;
        text-align: left;
        max-width: 300px;
        margin-left: auto;
        margin-right: auto;
    }

    .suggestions ul {
        margin-top: 0.5rem;
        padding-left: 1.5rem;
    }

    .suggestions li {
        margin-bottom: 0.25rem;
    }

    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }

    @media (max-width: 768px) {
        .search-overlay {
            padding: 1rem;
        }

        .search-results-header {
            padding: 1.5rem;
        }

        .search-results-stats {
            padding: 1rem 1.5rem;
        }

        .full-search-result {
            padding: 1rem;
        }

        .result-meta {
            flex-direction: column;
            gap: 0.5rem;
        }
    }
`;

const searchStyleSheet = document.createElement('style');
searchStyleSheet.textContent = searchStyles;
document.head.appendChild(searchStyleSheet);