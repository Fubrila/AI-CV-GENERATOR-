// Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initDashboard();
});

function initDashboard() {
    console.log('Dashboard initialized');
    
    // Update user info
    updateUserInfo();
    
    // Setup interactive elements
    setupTemplateSelection();
    setupCVActions();
    setupProgressAnimation();
    setupStatsCounters();
    
    // Setup event listeners
    setupEventListeners();
}

function updateUserInfo() {
    // Get user from localStorage or session
    const user = JSON.parse(localStorage.getItem('currentUser')) || {
        name: 'John Doe',
        email: 'john@example.com'
    };
    
    // Update user name in elements
    const userNameElements = document.querySelectorAll('.user-name, .hero-text h2 span');
    userNameElements.forEach(el => {
        if (el.textContent.includes('John')) {
            el.textContent = user.name.split(' ')[0];
        }
    });
}

function setupTemplateSelection() {
    const templateButtons = document.querySelectorAll('.template-btn');
    const templateCards = document.querySelectorAll('.template-card .btn');
    
    templateButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            templateButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const template = this.dataset.template;
            console.log(`Selected template: ${template}`);
        });
    });
    
    templateCards.forEach(card => {
        card.addEventListener('click', function(e) {
            e.stopPropagation();
            const templateCard = this.closest('.template-card');
            
            if (templateCard.classList.contains('premium')) {
                alert('Upgrade to Premium to use this template!');
                return;
            }
            
            // Navigate to upload page with selected template
            const templateName = templateCard.querySelector('h4').textContent;
            alert(`Using ${templateName} template. Redirecting to CV creation...`);
            window.location.href = 'upload.html';
        });
    });
}

function setupCVActions() {
    // Edit buttons
    const editButtons = document.querySelectorAll('.cv-footer .btn-outline');
    editButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const cvName = this.closest('.cv-card').querySelector('h4').textContent;
            alert(`Editing CV: ${cvName}`);
            // In real app, navigate to edit page
        });
    });
    
    // Download buttons
    const downloadButtons = document.querySelectorAll('.cv-footer .btn-primary');
    downloadButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const cvName = this.closest('.cv-card').querySelector('h4').textContent;
            alert(`Downloading CV: ${cvName}`);
            simulateDownload();
        });
    });
    
    // CV action menu
    const actionButtons = document.querySelectorAll('.cv-action-btn');
    actionButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const cvCard = this.closest('.cv-card');
            showCVContextMenu(cvCard);
        });
    });
}

function simulateDownload() {
    // Show download progress
    const downloadBtn = event.target.closest('.btn-primary');
    const originalText = downloadBtn.innerHTML;
    
    downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Downloading...';
    downloadBtn.disabled = true;
    
    setTimeout(() => {
        downloadBtn.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
        showNotification('CV downloaded successfully!', 'success');
        
        // Update download count
        const downloadCount = downloadBtn.closest('.cv-card').querySelector('.fa-download').nextSibling;
        if (downloadCount) {
            const current = parseInt(downloadCount.textContent) || 0;
            downloadCount.textContent = current + 1;
        }
        
        // Reset button after 2 seconds
        setTimeout(() => {
            downloadBtn.innerHTML = originalText;
            downloadBtn.disabled = false;
        }, 2000);
    }, 1500);
}

function showCVContextMenu(cvCard) {
    // In a real app, show a context menu with options
    const cvName = cvCard.querySelector('h4').textContent;
    const options = ['Duplicate', 'Rename', 'Share', 'Archive', 'Delete'];
    
    const menu = document.createElement('div');
    menu.className = 'context-menu';
    menu.innerHTML = `
        <div class="menu-content">
            <h4>${cvName}</h4>
            <ul>
                ${options.map(option => `
                    <li><a href="#" onclick="handleCVAction('${option.toLowerCase()}', '${cvName}')">${option}</a></li>
                `).join('')}
            </ul>
        </div>
    `;
    
    // Add styles
    menu.style.cssText = `
        position: absolute;
        background: rgba(30, 41, 59, 0.95);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 12px;
        padding: 15px;
        min-width: 180px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: fadeIn 0.2s ease-out;
    `;
    
    document.body.appendChild(menu);
    
    // Position menu near the button
    const rect = cvCard.getBoundingClientRect();
    menu.style.top = rect.top + 'px';
    menu.style.right = window.innerWidth - rect.right + 'px';
    
    // Remove menu when clicking outside
    setTimeout(() => {
        document.addEventListener('click', function closeMenu(e) {
            if (!menu.contains(e.target)) {
                menu.remove();
                document.removeEventListener('click', closeMenu);
            }
        });
    }, 100);
}

function handleCVAction(action, cvName) {
    switch(action) {
        case 'duplicate':
            alert(`Duplicating CV: ${cvName}`);
            break;
        case 'rename':
            const newName = prompt(`Rename CV "${cvName}" to:`, cvName);
            if (newName) {
                alert(`Renamed to: ${newName}`);
            }
            break;
        case 'share':
            alert(`Sharing CV: ${cvName}`);
            break;
        case 'archive':
            alert(`Archived CV: ${cvName}`);
            break;
        case 'delete':
            if (confirm(`Delete CV "${cvName}"?`)) {
                alert(`Deleted CV: ${cvName}`);
            }
            break;
    }
}

function setupProgressAnimation() {
    // Animate progress bar
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
        setTimeout(() => {
            progressFill.style.width = '25%'; // Example: 25% complete
        }, 500);
    }
}

function setupStatsCounters() {
    // Animate counter numbers
    const counters = document.querySelectorAll('.stat-content h3');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        if (!isNaN(target) && target > 0) {
            animateCounter(counter, target);
        }
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const duration = 1500; // 1.5 seconds
    const stepTime = duration / 100;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            clearInterval(timer);
            element.textContent = target;
        } else {
            element.textContent = Math.floor(current);
        }
    }, stepTime);
}

function setupEventListeners() {
    // New CV button
    const newCVBtn = document.querySelector('.btn-primary[onclick*="upload.html"]');
    if (newCVBtn) {
        newCVBtn.addEventListener('click', function(e) {
            if (!this.onclick) {
                e.preventDefault();
                window.location.href = 'upload.html';
            }
        });
    }
    
    // Premium button
    const premiumBtn = document.querySelector('.btn-primary[onclick*="premium"]');
    if (premiumBtn) {
        premiumBtn.addEventListener('click', function(e) {
            if (!this.onclick) {
                e.preventDefault();
                showPremiumModal();
            }
        });
    }
    
    // View All buttons
    const viewAllButtons = document.querySelectorAll('.btn-outline[href^="#"]');
    viewAllButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('href').substring(1);
            alert(`Viewing all ${section}`);
        });
    });
}

function showPremiumModal() {
    const modal = document.createElement('div');
    modal.className = 'premium-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3><i class="fas fa-crown"></i> Upgrade to Premium</h3>
                <button class="close-modal">&times;</button>
            </div>
            <div class="modal-body">
                <div class="premium-features">
                    <div class="feature">
                        <i class="fas fa-check-circle"></i>
                        <span>Unlock all templates</span>
                    </div>
                    <div class="feature">
                        <i class="fas fa-check-circle"></i>
                        <span>Priority AI processing</span>
                    </div>
                    <div class="feature">
                        <i class="fas fa-check-circle"></i>
                        <span>Advanced analytics</span>
                    </div>
                    <div class="feature">
                        <i class="fas fa-check-circle"></i>
                        <span>Custom branding</span>
                    </div>
                </div>
                <div class="pricing">
                    <div class="price">$9.99<span>/month</span></div>
                    <p>or $99/year (save 17%)</p>
                </div>
                <button class="btn btn-primary btn-lg" onclick="upgradeToPremium()">
                    <i class="fas fa-bolt"></i> Upgrade Now
                </button>
            </div>
        </div>
    `;
    
    // Add styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.7);
        backdrop-filter: blur(5px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        animation: fadeIn 0.3s ease-out;
    `;
    
    document.body.appendChild(modal);
    
    // Close modal
    modal.querySelector('.close-modal').addEventListener('click', () => {
        modal.remove();
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function upgradeToPremium() {
    alert('Redirecting to payment...');
    // In real app, redirect to payment gateway
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(30, 41, 59, 0.95);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-left: 4px solid ${type === 'success' ? '#10b981' : '#8b5cf6'};
        border-radius: 12px;
        padding: 15px 20px;
        color: white;
        box-shadow: 0 10px 25px rgba(0,0,0,0.3);
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
        display: flex;
        align-items: center;
        gap: 12px;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize when page loads
window.addEventListener('load', () => {
    // Trigger animations
    const elements = document.querySelectorAll('.hero-section, .step-card, .cv-card, .feature-card');
    elements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
    });
});