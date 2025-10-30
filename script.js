// Main App Initialization
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    initializeDarkMode();
    initializeProgressBars();
    initializeChat();
    initializeReminders();
    initializeXPSystem();
    initializeNavigation();
    initializeInteractiveElements();
    
    console.log('MindCare app initialized successfully!');
}

// Dark Mode Functionality
function initializeDarkMode() {
    const darkToggle = document.getElementById('darkToggle');
    const darkBtn = document.querySelector('.dark-btn');

    darkToggle.addEventListener('change', function() {
        document.body.classList.toggle('dark-mode', this.checked);
        
        // Update button icon
        const icon = darkBtn.querySelector('i');
        if (this.checked) {
            icon.className = 'fa-solid fa-sun';
        } else {
            icon.className = 'fa-solid fa-moon';
        }
        
        // Save preference to localStorage
        localStorage.setItem('darkMode', this.checked);
    });

    // Check for saved dark mode preference
    if (localStorage.getItem('darkMode') === 'true') {
        darkToggle.checked = true;
        document.body.classList.add('dark-mode');
        const icon = darkBtn.querySelector('i');
        icon.className = 'fa-solid fa-sun';
    }
}

// Progress Bars System
function initializeProgressBars() {
    const progressBars = document.querySelectorAll('.progress');

    // Initialize progress bars with their data attributes
    progressBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        if (progress) {
            bar.style.width = `${progress}%`;
        }
    });

    // Simulate progress updates
    function updateProgress() {
        progressBars.forEach(bar => {
            const currentWidth = parseInt(bar.style.width) || parseInt(bar.getAttribute('data-progress')) || 0;
            const targetWidth = Math.min(currentWidth + Math.random() * 10, 100);
            bar.style.width = `${targetWidth}%`;
            bar.setAttribute('data-progress', targetWidth);
        });
    }

    // Update progress every 10 seconds
    setInterval(updateProgress, 10000);
}

// Chat System
function initializeChat() {
    const chatBoxes = document.querySelectorAll('.chat-box');

    function addMessage(chatBox, sender, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-msg ${sender}`;
        messageDiv.textContent = text;
        chatBox.appendChild(messageDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    // Simulate chat interaction for main chat
    const mainChatBox = document.querySelector('#dashboard .chat-box');
    if (mainChatBox) {
        // Clear existing messages
        mainChatBox.innerHTML = '';
        
        // Add initial messages with delay
        setTimeout(() => addMessage(mainChatBox, 'bot', 'Hi! Need help with Algorithms?'), 500);
        setTimeout(() => addMessage(mainChatBox, 'user', 'Yes, explain Sorting.'), 1500);
        setTimeout(() => addMessage(mainChatBox, 'bot', 'Sorting is arranging elements in order...'), 2500);
        
        // Add new bot message after delay
        setTimeout(() => {
            addMessage(mainChatBox, 'bot', 'Would you like me to explain a specific sorting algorithm?');
        }, 4000);
    }

    // Initialize learning section chat
    const learningChatBox = document.querySelector('#learning .chat-box');
    if (learningChatBox) {
        learningChatBox.innerHTML = '';
        setTimeout(() => addMessage(learningChatBox, 'bot', 'Ready to learn something new today?'), 500);
        setTimeout(() => addMessage(learningChatBox, 'user', 'Help me with JavaScript promises'), 1500);
        setTimeout(() => addMessage(learningChatBox, 'bot', 'Promises handle asynchronous operations...'), 2500);
    }
}

// Reminders System
function initializeReminders() {
    const reminders = [
        "🔔 Time for a 5-min stretch break!",
        "💧 Drink some water.",
        "👀 Rest your eyes for 20 seconds.",
        "🧘 Practice deep breathing for 1 minute.",
        "🚶 Take a short walk around.",
        "🎵 Listen to some relaxing music.",
        "📚 Review what you learned today",
        "💪 Do some quick exercises",
        "🌿 Get some fresh air",
        "🎯 Refocus on your goals"
    ];

    function showRandomReminder() {
        const reminderCard = document.querySelector('.reminder-text');
        if (reminderCard) {
            const randomReminder = reminders[Math.floor(Math.random() * reminders.length)];
            reminderCard.textContent = randomReminder;
            
            // Add notification effect
            reminderCard.parentElement.style.animation = 'pulse 1s';
            setTimeout(() => {
                reminderCard.parentElement.style.animation = '';
            }, 1000);
        }
    }

    // Show reminder every 2 minutes
    setInterval(showRandomReminder, 120000);
}

// XP and Gamification System
let xp = 1200;
let level = 3;

function initializeXPSystem() {
    const xpElement = document.querySelector('.xp-display');
    
    // Load saved XP and level
    if (localStorage.getItem('mindcareXP')) {
        xp = parseInt(localStorage.getItem('mindcareXP'));
        level = parseInt(localStorage.getItem('mindcareLevel'));
        updateXPDisplay();
    }

    // Get Started Button
    const getStartedBtn = document.querySelector('.cta-button');
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', function() {
            // Add XP for getting started
            addXP(50);
            
            // Show welcome message
            showNotification('Welcome to MindCare! Your wellness and learning journey begins now. 🚀', 'success');
            
            // Animate the button
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    }

    // Add XP when user interacts with the app
    document.addEventListener('click', function(e) {
        // Don't add XP for system interactions
        if (!e.target.matches('.dark-btn, .dark-btn *')) {
            // Small chance to add XP on any click
            if (Math.random() < 0.1) {
                addXP(1);
            }
        }
    });
}

function addXP(points) {
    xp += points;
    
    // Check for level up
    const newLevel = Math.floor(xp / 500) + 1;
    if (newLevel > level) {
        level = newLevel;
        showLevelUpNotification();
    }
    
    // Update display
    updateXPDisplay();
    
    // Save to localStorage
    localStorage.setItem('mindcareXP', xp);
    localStorage.setItem('mindcareLevel', level);
}

function updateXPDisplay() {
    const xpElement = document.querySelector('.xp-display');
    if (xpElement) {
        xpElement.textContent = `Level: ${level} | XP: ${xp}`;
    }
}

function showLevelUpNotification() {
    const notification = document.createElement('div');
    notification.className = 'level-up-notification';
    notification.innerHTML = `
        <h3>🎉 Level Up!</h3>
        <p>You've reached Level ${level}!</p>
        <p>+50 XP Bonus!</p>
    `;
    
    document.body.appendChild(notification);
    
    // Add bonus XP for leveling up
    addXP(50);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Navigation System
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const contentSections = document.querySelectorAll('.content-section');
    const currentSectionElement = document.querySelector('.current-section');
    const sectionDescriptionElement = document.querySelector('.section-description');

    // Section descriptions
    const sectionData = {
        dashboard: {
            title: 'Dashboard',
            description: 'Your complete overview of learning progress and wellness metrics'
        },
        wellness: {
            title: 'Wellness Center',
            description: 'Track your health, mood, and overall wellbeing'
        },
        learning: {
            title: 'Learning Hub',
            description: 'Personalized learning paths and AI-powered study assistance'
        },
        community: {
            title: 'Community',
            description: 'Connect with fellow learners and share your journey'
        }
    };

    // Navigation click handler
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            
            // Update active navigation
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Update section display
            currentSectionElement.textContent = sectionData[sectionId].title;
            sectionDescriptionElement.textContent = sectionData[sectionId].description;
            
            // Show selected section
            contentSections.forEach(section => {
                section.classList.remove('active');
            });
            document.getElementById(sectionId).classList.add('active');
            
            // Add XP for navigation
            addXP(5);
            
            // Add click effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            console.log(`Navigated to ${sectionData[sectionId].title} section!`);
        });
    });
}

// Interactive Elements
function initializeInteractiveElements() {
    // Wellness buttons
    const wellnessButtons = document.querySelectorAll('.wellness-btn');
    wellnessButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.textContent;
            showNotification(`Starting ${action.toLowerCase()} session! 🧘`, 'info');
            addXP(10);
            
            // Add click effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // Study group buttons
    const groupButtons = document.querySelectorAll('.group-btn');
    groupButtons.forEach(button => {
        button.addEventListener('click', function() {
            const groupName = this.closest('.group').querySelector('h4').textContent;
            showNotification(`Joining ${groupName} study group! 👥`, 'success');
            addXP(15);
            
            // Update button state
            this.textContent = 'Joined!';
            this.disabled = true;
            this.style.background = '#6c757d';
            
            // Add click effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // Chat input functionality
    const chatInputs = document.querySelectorAll('.chat-input');
    chatInputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && this.value.trim()) {
                const chatBox = this.previousElementSibling;
                addMessage(chatBox, 'user', this.value);
                
                // Simulate bot response
                setTimeout(() => {
                    const responses = [
                        "Great question! Let me explain that...",
                        "I'd be happy to help with that!",
                        "That's an interesting topic! Here's what I know...",
                        "Thanks for asking! Here's some information...",
                        "I can help you with that! Let me break it down..."
                    ];
                    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                    addMessage(chatBox, 'bot', randomResponse);
                }, 1000);
                
                this.value = '';
                addXP(2);
            }
        });
    });

    // Schedule items
    const scheduleItems = document.querySelectorAll('.schedule-item');
    scheduleItems.forEach(item => {
        item.addEventListener('click', function() {
            const wasCompleted = this.classList.contains('completed');
            this.classList.toggle('completed');
            
            if (!wasCompleted) {
                addXP(10);
                showNotification('Task completed! ✅ +10 XP', 'success');
            }
            
            // Add click effect
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // Badges
    const badges = document.querySelectorAll('.badge');
    badges.forEach(badge => {
        badge.addEventListener('click', function() {
            showNotification(`You earned the "${this.textContent}" badge! 🏆`, 'info');
            addXP(15);
            
            // Add click effect
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // Leaderboard items
    const leaderboardItems = document.querySelectorAll('.leaderboard-item');
    leaderboardItems.forEach(item => {
        item.addEventListener('click', function() {
            const name = this.textContent.split(' - ')[0].trim();
            showNotification(`Viewing ${name}'s profile and achievements! 👤`, 'info');
            addXP(2);
            
            // Add click effect
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // Learning list items
    const learningItems = document.querySelectorAll('.learning-list li');
    learningItems.forEach(item => {
        item.addEventListener('click', function() {
            if (!this.classList.contains('completed')) {
                this.classList.add('completed');
                this.textContent = this.textContent.replace('⏳', '✅').replace('🔄', '✅');
                addXP(5);
                showNotification('Learning task completed! 📚 +5 XP', 'success');
            }
            
            // Add click effect
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// Utility Functions
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.custom-notification');
    existingNotifications.forEach(notification => notification.remove());

    const notification = document.createElement('div');
    notification.className = `custom-notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#2575fc'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        z-index: 10000;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        animation: slideInRight 0.3s ease;
        max-width: 300px;
        font-weight: 500;
    `;

    document.body.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Add additional animation keyframes
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .learning-list li.completed {
        text-decoration: line-through;
        opacity: 0.7;
        background: #e8f5e8;
        padding: 8px 12px;
        border-radius: 5px;
    }
`;
document.head.appendChild(additionalStyles);

// Export functions for global access (if needed)
window.MindCare = {
    addXP,
    showNotification,
    initializeApp
};