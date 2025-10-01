// questions.js
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the questions functionality
    initializeQuestions();
});

function initializeQuestions() {
    const questionsContainer = document.querySelector('.questions-list');
    const askQuestionBtn = document.getElementById('askQuestionBtn');
    const askQuestionModal = document.getElementById('askQuestionModal');
    const closeModal = document.querySelector('.close-modal');
    const cancelQuestion = document.getElementById('cancelQuestion');
    const askQuestionForm = document.getElementById('askQuestionForm');
    const loadMoreBtn = document.getElementById('loadMoreQuestions');

    // Sample questions data
    const sampleQuestions = [
        {
            id: 1,
            title: "What's the best way to optimize blog posts for featured snippets?",
            content: "I've been trying to get my content to appear in Google's featured snippets but haven't had much success. What specific strategies have worked for you?",
            category: "SEO",
            date: "2 hours ago",
            votes: 24,
            answers: 8,
            author: "JohnDoe",
            tags: ["SEO", "Google", "Content Optimization"]
        },
        {
            id: 2,
            title: "How much should I charge for sponsored blog posts?",
            content: "I'm getting my first sponsorship offers for my lifestyle blog (10k monthly visitors). What's a reasonable rate to charge brands?",
            category: "Monetization",
            date: "5 hours ago",
            votes: 15,
            answers: 12,
            author: "CreativeWriter",
            tags: ["Monetization", "Sponsorships", "Pricing"]
        },
        {
            id: 3,
            title: "Which AI writing tool gives the most human-like content?",
            content: "I've tried several AI writing assistants, but the content often sounds robotic. Which tools have you found produce the most natural-sounding blog posts?",
            category: "AI Tools",
            date: "Yesterday",
            votes: 31,
            answers: 14,
            author: "TechBlogger",
            tags: ["AI Tools", "Content Writing", "Productivity"]
        },
        {
            id: 4,
            title: "How to handle negative comments on my blog?",
            content: "I recently published a controversial opinion piece and the comments are getting pretty negative. What's the best way to handle this situation?",
            category: "Community",
            date: "3 days ago",
            votes: 2,
            answers: 0,
            author: "OpinionWriter",
            tags: ["Community", "Moderation", "Engagement"]
        },
        {
            id: 5,
            title: "What's the ideal blog post length for SEO in 2024?",
            content: "I've heard conflicting advice about optimal post length. Some say 1,500 words minimum, others say quality over quantity. What does the data show?",
            category: "SEO",
            date: "4 days ago",
            votes: 42,
            answers: 21,
            author: "DataDrivenBlogger",
            tags: ["SEO", "Content Strategy", "Best Practices"]
        }
    ];

    // Load questions from localStorage or use sample questions
    function loadQuestions() {
        const savedQuestions = localStorage.getItem('blogQuestions');
        if (savedQuestions) {
            return JSON.parse(savedQuestions);
        } else {
            // Save sample questions to localStorage for first time
            localStorage.setItem('blogQuestions', JSON.stringify(sampleQuestions));
            return sampleQuestions;
        }
    }

    // Save questions to localStorage
    function saveQuestions(questions) {
        localStorage.setItem('blogQuestions', JSON.stringify(questions));
    }

    // Display all questions
    function displayQuestions() {
        const questions = loadQuestions();
        
        // Sort questions by date (newest first)
        questions.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        const questionsHTML = questions.map(question => {
            const isUnanswered = question.answers === 0;
            const tagsHTML = question.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
            
            return `
            <div class="question-card ${isUnanswered ? 'unanswered' : ''}" data-id="${question.id}">
                <div class="question-votes">
                    <button class="vote-btn upvote" onclick="voteQuestion(${question.id}, 'up')">
                        <i class="fas fa-chevron-up"></i>
                    </button>
                    <span class="vote-count">${question.votes}</span>
                    <button class="vote-btn downvote" onclick="voteQuestion(${question.id}, 'down')">
                        <i class="fas fa-chevron-down"></i>
                    </button>
                </div>
                
                <div class="question-content">
                    <h3><a href="javascript:void(0)" onclick="viewQuestion(${question.id})">${question.title}</a></h3>
                    <p>${question.content}</p>
                    
                    <div class="question-meta">
                        <div class="question-tags">
                            ${tagsHTML}
                        </div>
                        <div class="question-info">
                            <span class="answers-count">
                                <i class="fas fa-comments"></i> ${question.answers} answers
                            </span>
                            <span class="question-date">
                                Asked ${question.date} by <strong>${question.author}</strong>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            `;
        }).join('');

        if (questionsContainer) {
            questionsContainer.innerHTML = questionsHTML;
        }
    }

    // Modal functionality
    function setupModal() {
        // Show modal
        if (askQuestionBtn) {
            askQuestionBtn.addEventListener('click', function() {
                if (askQuestionModal) {
                    askQuestionModal.style.display = 'block';
                }
            });
        }

        // Close modal
        if (closeModal) {
            closeModal.addEventListener('click', function() {
                if (askQuestionModal) {
                    askQuestionModal.style.display = 'none';
                }
            });
        }

        // Cancel button
        if (cancelQuestion) {
            cancelQuestion.addEventListener('click', function() {
                if (askQuestionModal) {
                    askQuestionModal.style.display = 'none';
                }
            });
        }

        // Close modal when clicking outside
        window.addEventListener('click', function(event) {
            if (event.target === askQuestionModal) {
                askQuestionModal.style.display = 'none';
            }
        });

        // Form submission
        if (askQuestionForm) {
            askQuestionForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const title = document.getElementById('questionTitle').value.trim();
                const details = document.getElementById('questionDetails').value.trim();
                const tagsInput = document.getElementById('questionTags').value.trim();

                if (!title || !details) {
                    alert('Please fill in all required fields.');
                    return;
                }

                // Parse tags
                const tags = tagsInput ? tagsInput.split(',').map(tag => tag.trim()).filter(tag => tag) : ['General'];

                // Create new question
                const newQuestion = {
                    id: Date.now(), // Use timestamp as unique ID
                    title: title,
                    content: details,
                    category: tags[0] || 'General',
                    date: 'Just now',
                    votes: 0,
                    answers: 0,
                    author: 'You',
                    tags: tags
                };

                // Save to localStorage
                const questions = loadQuestions();
                questions.unshift(newQuestion); // Add to beginning of array
                saveQuestions(questions);

                // Update display
                displayQuestions();

                // Close modal and reset form
                askQuestionModal.style.display = 'none';
                askQuestionForm.reset();

                alert('Question posted successfully!');
            });
        }
    }

    // Load more functionality
    function setupLoadMore() {
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', function() {
                // For demo purposes, we'll just reload the same questions
                displayQuestions();
                alert('More questions loaded!');
            });
        }
    }

    // Global functions
    window.viewQuestion = function(questionId) {
        const questions = loadQuestions();
        const question = questions.find(q => q.id === questionId);
        if (question) {
            alert(`Question: ${question.title}\n\n${question.content}\n\nCategory: ${question.category}\nDate: ${question.date}\nAuthor: ${question.author}\nAnswers: ${question.answers}`);
        }
    };

    window.answerQuestion = function(questionId) {
        const answer = prompt('Enter your answer:');
        if (answer && answer.trim()) {
            const questions = loadQuestions();
            const questionIndex = questions.findIndex(q => q.id === questionId);
            
            if (questionIndex !== -1) {
                questions[questionIndex].answers += 1;
                saveQuestions(questions);
                displayQuestions();
                alert('Answer submitted!');
            } else {
                alert('Question not found!');
            }
        }
    };

    window.voteQuestion = function(questionId, type) {
        const questions = loadQuestions();
        const questionIndex = questions.findIndex(q => q.id === questionId);
        
        if (questionIndex !== -1) {
            if (type === 'up') {
                questions[questionIndex].votes += 1;
            } else if (type === 'down') {
                questions[questionIndex].votes -= 1;
            }
            
            saveQuestions(questions);
            displayQuestions();
        }
    };

    // Initialize everything
    displayQuestions();
    setupModal();
    setupLoadMore();
}