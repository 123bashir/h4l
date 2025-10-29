// Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize dashboard
    initializeDashboard();
    initializeAIChat();
    initializeNotifications();
    initializeQuickActions();
});

// Dashboard Initialization
function initializeDashboard() {
    // Add smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add loading animation to cards
    const cards = document.querySelectorAll('.dashboard-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });

    // Add hover effects to metric cards
    const metricCards = document.querySelectorAll('.metric-card');
    metricCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
        });
    });
}

// AI Chat Initialization
function initializeAIChat() {
    const aiChatBtn = document.getElementById('aiChatBtn');
    const aiChatModal = new bootstrap.Modal(document.getElementById('aiChatModal'));
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatMessages = document.getElementById('chatMessages');
    const chatSuggestions = document.getElementById('chatSuggestions');

    // Open AI Chat Modal
    aiChatBtn.addEventListener('click', function() {
        aiChatModal.show();
        chatInput.focus();
    });

    // Send message functionality
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;

        // Add user message to chat
        addMessageToChat(message, 'user');
        chatInput.value = '';

        // Show typing indicator
        showTypingIndicator();

        // Simulate AI response (replace with actual API call)
        setTimeout(() => {
            hideTypingIndicator();
            const aiResponse = generateAIResponse(message);
            addMessageToChat(aiResponse, 'ai');
        }, 1500 + Math.random() * 1000); // Random delay between 1.5-2.5 seconds
    }

    // Send button click
    sendBtn.addEventListener('click', sendMessage);

    // Enter key press
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Suggestion chips
    document.querySelectorAll('.suggestion-chip, .suggestion-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const query = this.getAttribute('data-query');
            if (query) {
                chatInput.value = query;
                sendMessage();
            }
        });
    });

    // Add message to chat
    function addMessageToChat(message, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = sender === 'ai' ? '<i class="bi bi-robot"></i>' : '<i class="bi bi-person-fill"></i>';
        
        const content = document.createElement('div');
        content.className = 'message-content';
        
        const bubble = document.createElement('div');
        bubble.className = 'message-bubble';
        bubble.innerHTML = `<p>${message}</p>`;
        
        const time = document.createElement('div');
        time.className = 'message-time';
        time.textContent = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        content.appendChild(bubble);
        content.appendChild(time);
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Add animation
        messageDiv.style.opacity = '0';
        messageDiv.style.transform = 'translateY(20px)';
        setTimeout(() => {
            messageDiv.style.transition = 'all 0.3s ease';
            messageDiv.style.opacity = '1';
            messageDiv.style.transform = 'translateY(0)';
        }, 100);
    }

    // Show typing indicator
    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message ai-message typing-indicator';
        typingDiv.innerHTML = `
            <div class="message-avatar">
                <i class="bi bi-robot"></i>
            </div>
            <div class="message-content">
                <div class="message-bubble">
                    <div class="loading-dots">
                        <div class="loading-dot"></div>
                        <div class="loading-dot"></div>
                        <div class="loading-dot"></div>
                    </div>
                </div>
            </div>
        `;
        
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Hide typing indicator
    function hideTypingIndicator() {
        const typingIndicator = document.querySelector('.typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    // Generate AI response (replace with actual API integration)
    function generateAIResponse(userMessage) {
        const responses = {
            'flu symptoms': 'Common flu symptoms include fever, chills, cough, sore throat, runny or stuffy nose, muscle or body aches, headaches, and fatigue. If you experience severe symptoms or have underlying health conditions, please consult a healthcare provider immediately.',
            'stress management': 'Here are some effective stress management techniques: 1) Practice deep breathing exercises, 2) Engage in regular physical activity, 3) Maintain a healthy sleep schedule, 4) Try meditation or mindfulness, 5) Connect with friends and family, 6) Consider professional counseling if needed.',
            'diet advice': 'A healthy diet should include: plenty of fruits and vegetables, whole grains, lean proteins, healthy fats, and adequate hydration. Limit processed foods, added sugars, and excessive sodium. Consider consulting a nutritionist for personalized advice.',
            'sleep tips': 'For better sleep: maintain a consistent sleep schedule, create a relaxing bedtime routine, keep your bedroom cool and dark, avoid screens before bed, limit caffeine and alcohol, and exercise regularly but not too close to bedtime.',
            'exercise plan': 'A balanced exercise plan should include: 150 minutes of moderate aerobic activity per week, strength training 2-3 times per week, flexibility exercises, and balance training. Start slowly and gradually increase intensity. Always consult a doctor before starting a new exercise program.',
            'emergency': 'If you\'re experiencing a medical emergency, please call emergency services immediately. For non-emergency health concerns, you can contact your healthcare provider or use our emergency contact feature in the dashboard.'
        };

        const lowerMessage = userMessage.toLowerCase();
        
        for (const [key, response] of Object.entries(responses)) {
            if (lowerMessage.includes(key)) {
                return response;
            }
        }

        // Default responses
        const defaultResponses = [
            "I understand you're asking about your health. Could you provide more specific details about your concern?",
            "That's an important health question. I'd recommend consulting with a healthcare professional for personalized advice.",
            "I'm here to help with your health questions. Can you tell me more about your specific situation?",
            "For the most accurate health information, I'd suggest scheduling an appointment with your doctor.",
            "Your health is important. If you're experiencing concerning symptoms, please seek medical attention promptly."
        ];

        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }

    // Auto-resize chat input
    chatInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = this.scrollHeight + 'px';
    });
}

// Notifications
function initializeNotifications() {
    const notificationBtn = document.getElementById('notificationBtn');
    const notificationBadge = notificationBtn.querySelector('.notification-badge');
    
    // Simulate notification updates
    setInterval(() => {
        const currentCount = parseInt(notificationBadge.textContent);
        if (currentCount > 0 && Math.random() > 0.7) {
            notificationBadge.textContent = currentCount - 1;
            if (currentCount - 1 === 0) {
                notificationBadge.style.display = 'none';
            }
        }
    }, 30000); // Check every 30 seconds

    // Notification click handler
    notificationBtn.addEventListener('click', function() {
        // Show notification dropdown or modal
        showNotificationModal();
    });
}

function showNotificationModal() {
    // Create notification modal
    const modal = document.createElement('div');
    modal.className = 'notification-modal';
    modal.innerHTML = `
        <div class="notification-content">
            <div class="notification-header">
                <h4>Notifications</h4>
                <button class="close-notifications">&times;</button>
            </div>
            <div class="notification-list">
                <div class="notification-item">
                    <i class="bi bi-calendar-check text-primary"></i>
                    <div class="notification-text">
                        <strong>Appointment Reminder</strong>
                        <p>Your appointment with Dr. Johnson is in 2 hours</p>
                        <small>10 minutes ago</small>
                    </div>
                </div>
                <div class="notification-item">
                    <i class="bi bi-capsule text-success"></i>
                    <div class="notification-text">
                        <strong>Medication Reminder</strong>
                        <p>Time to take your morning medication</p>
                        <small>1 hour ago</small>
                    </div>
                </div>
                <div class="notification-item">
                    <i class="bi bi-heart-pulse text-danger"></i>
                    <div class="notification-text">
                        <strong>Health Check</strong>
                        <p>Your weekly health report is ready</p>
                        <small>2 hours ago</small>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Add styles
    modal.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        width: 350px;
        background: white;
        border-radius: 16px;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.2);
        z-index: 1050;
        animation: slideInRight 0.3s ease;
    `;

    document.body.appendChild(modal);

    // Close modal
    modal.querySelector('.close-notifications').addEventListener('click', () => {
        modal.remove();
    });

    // Close on outside click
    setTimeout(() => {
        document.addEventListener('click', function closeModal(e) {
            if (!modal.contains(e.target) && e.target !== document.getElementById('notificationBtn')) {
                modal.remove();
                document.removeEventListener('click', closeModal);
            }
        });
    }, 100);
}

// Quick Actions
function initializeQuickActions() {
    const actionBtns = document.querySelectorAll('.action-btn');
    
    actionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            handleQuickAction(action);
        });
    });
}

function handleQuickAction(action) {
    switch(action) {
        case 'symptom-check':
            // Open AI chat for symptom checking
            document.getElementById('aiChatBtn').click();
            break;
        case 'book-appointment':
            // Show appointment booking modal
            showAppointmentModal();
            break;
        case 'emergency':
            // Show emergency contact options
            showEmergencyModal();
            break;
        case 'medication':
            // Show medication management
            showMedicationModal();
            break;
    }
}

function showAppointmentModal() {
    // Create appointment booking modal
    const modal = document.createElement('div');
    modal.className = 'modal fade show';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Book Appointment</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <form>
                        <div class="row">
                            <div class="col-md-6 mb-3">
                                <label class="form-label">Select Doctor</label>
                                <select class="form-select">
                                    <option>Dr. Sarah Johnson - General Medicine</option>
                                    <option>Dr. Michael Chen - Cardiology</option>
                                    <option>Dr. Emily Davis - Dermatology</option>
                                </select>
                            </div>
                            <div class="col-md-6 mb-3">
                                <label class="form-label">Appointment Type</label>
                                <select class="form-select">
                                    <option>General Checkup</option>
                                    <option>Follow-up</option>
                                    <option>Consultation</option>
                                </select>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-md-6 mb-3">
                                <label class="form-label">Date</label>
                                <input type="date" class="form-control">
                            </div>
                            <div class="col-md-6 mb-3">
                                <label class="form-label">Time</label>
                                <select class="form-select">
                                    <option>9:00 AM</option>
                                    <option>10:00 AM</option>
                                    <option>11:00 AM</option>
                                    <option>2:00 PM</option>
                                    <option>3:00 PM</option>
                                </select>
                            </div>
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Reason for Visit</label>
                            <textarea class="form-control" rows="3" placeholder="Briefly describe your symptoms or reason for the appointment"></textarea>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                    <button type="button" class="btn btn-primary">Book Appointment</button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    
    // Add backdrop
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop fade show';
    document.body.appendChild(backdrop);

    // Close modal
    modal.querySelector('.btn-close, .btn-secondary').addEventListener('click', () => {
        modal.remove();
        backdrop.remove();
    });
}

function showEmergencyModal() {
    const modal = document.createElement('div');
    modal.className = 'modal fade show';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header bg-danger text-white">
                    <h5 class="modal-title">Emergency Contact</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body text-center">
                    <div class="emergency-options">
                        <button class="btn btn-danger btn-lg mb-3 w-100">
                            <i class="bi bi-telephone-fill"></i>
                            Call Emergency (911)
                        </button>
                        <button class="btn btn-warning btn-lg mb-3 w-100">
                            <i class="bi bi-hospital"></i>
                            Nearest Hospital
                        </button>
                        <button class="btn btn-info btn-lg w-100">
                            <i class="bi bi-person-heart"></i>
                            Contact Your Doctor
                        </button>
                    </div>
                    <div class="mt-4">
                        <p class="text-muted">In case of emergency, always call 911 first.</p>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop fade show';
    document.body.appendChild(backdrop);

    modal.querySelector('.btn-close').addEventListener('click', () => {
        modal.remove();
        backdrop.remove();
    });
}

function showMedicationModal() {
    const modal = document.createElement('div');
    modal.className = 'modal fade show';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Medication Management</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div class="medication-list">
                        <div class="medication-item">
                            <div class="medication-info">
                                <h6>Lisinopril 10mg</h6>
                                <p class="text-muted">Take once daily with food</p>
                            </div>
                            <div class="medication-status">
                                <span class="badge bg-success">Taken</span>
                                <small class="text-muted">8:00 AM</small>
                            </div>
                        </div>
                        <div class="medication-item">
                            <div class="medication-info">
                                <h6>Metformin 500mg</h6>
                                <p class="text-muted">Take twice daily with meals</p>
                            </div>
                            <div class="medication-status">
                                <span class="badge bg-warning">Pending</span>
                                <small class="text-muted">Due at 2:00 PM</small>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" class="btn btn-primary">Add Medication</button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop fade show';
    document.body.appendChild(backdrop);

    modal.querySelector('.btn-close').addEventListener('click', () => {
        modal.remove();
        backdrop.remove();
    });
}

// Contact Doctor functionality
document.addEventListener('DOMContentLoaded', function() {
    const contactBtns = document.querySelectorAll('.contact-btn');
    
    contactBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const type = this.classList.contains('emergency') ? 'emergency' : 
                        this.classList.contains('video-call') ? 'video' : 'message';
            handleContactDoctor(type);
        });
    });
});

function handleContactDoctor(type) {
    switch(type) {
        case 'emergency':
            showEmergencyModal();
            break;
        case 'video':
            showVideoCallModal();
            break;
        case 'message':
            showMessageModal();
            break;
    }
}

function showVideoCallModal() {
    const modal = document.createElement('div');
    modal.className = 'modal fade show';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Video Consultation</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body text-center">
                    <div class="video-placeholder">
                        <i class="bi bi-camera-video" style="font-size: 4rem; color: #6c757d;"></i>
                        <h4 class="mt-3">Video Consultation</h4>
                        <p class="text-muted">Connect with your doctor via video call</p>
                    </div>
                    <div class="available-doctors mt-4">
                        <h6>Available Doctors</h6>
                        <div class="doctor-list">
                            <div class="doctor-item">
                                <img src="./assets/img/testimonial/base.jpeg" class="doctor-avatar">
                                <div class="doctor-info">
                                    <h6>Dr. Sarah Johnson</h6>
                                    <small class="text-success">Online</small>
                                </div>
                                <button class="btn btn-primary btn-sm">Call Now</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop fade show';
    document.body.appendChild(backdrop);

    modal.querySelector('.btn-close').addEventListener('click', () => {
        modal.remove();
        backdrop.remove();
    });
}

function showMessageModal() {
    const modal = document.createElement('div');
    modal.className = 'modal fade show';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Send Message to Doctor</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <form>
                        <div class="mb-3">
                            <label class="form-label">Select Doctor</label>
                            <select class="form-select">
                                <option>Dr. Sarah Johnson</option>
                                <option>Dr. Michael Chen</option>
                                <option>Dr. Emily Davis</option>
                            </select>
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Subject</label>
                            <input type="text" class="form-control" placeholder="Brief subject of your message">
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Message</label>
                            <textarea class="form-control" rows="5" placeholder="Describe your symptoms or concerns in detail"></textarea>
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Priority</label>
                            <select class="form-select">
                                <option>Normal</option>
                                <option>Urgent</option>
                                <option>Emergency</option>
                            </select>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                    <button type="button" class="btn btn-primary">Send Message</button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop fade show';
    document.body.appendChild(backdrop);

    modal.querySelector('.btn-close').addEventListener('click', () => {
        modal.remove();
        backdrop.remove();
    });
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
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
    
    .notification-modal {
        position: fixed;
        top: 80px;
        right: 20px;
        width: 350px;
        background: white;
        border-radius: 16px;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.2);
        z-index: 1050;
        animation: slideInRight 0.3s ease;
    }
    
    .notification-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem;
        border-bottom: 1px solid #e9ecef;
    }
    
    .notification-item {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
        padding: 1rem;
        border-bottom: 1px solid #f8f9fa;
    }
    
    .notification-item:last-child {
        border-bottom: none;
    }
    
    .notification-text strong {
        display: block;
        margin-bottom: 0.25rem;
    }
    
    .notification-text p {
        margin: 0;
        color: #6c757d;
        font-size: 0.875rem;
    }
    
    .notification-text small {
        color: #adb5bd;
        font-size: 0.75rem;
    }
    
    .close-notifications {
        background: none;
        border: none;
        font-size: 1.5rem;
        color: #6c757d;
        cursor: pointer;
    }
    
    .medication-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem;
        border: 1px solid #e9ecef;
        border-radius: 8px;
        margin-bottom: 1rem;
    }
    
    .doctor-item {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        border: 1px solid #e9ecef;
        border-radius: 8px;
        margin-bottom: 1rem;
    }
    
    .doctor-avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        object-fit: cover;
    }
    
    .video-placeholder {
        padding: 3rem;
        background: #f8f9fa;
        border-radius: 8px;
        margin-bottom: 2rem;
    }
`;
document.head.appendChild(style);
