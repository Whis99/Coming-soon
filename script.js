// Countdown Timer Functionality
function updateCountdown() {
    // Set the target date (you can modify this to your desired launch date)
    const targetDate = new Date('2025-09-10T23:59:59').getTime();
    
    function updateTimer() {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        // Debug logging
        console.log('Target date:', new Date(targetDate));
        console.log('Current time:', new Date(now));
        console.log('Distance:', distance);
        
        // If the countdown is finished
        if (distance < 0) {
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            return;
        }
        
        // Calculate time units
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % days) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Debug logging
        console.log('Calculated time:', { days, hours, minutes, seconds });
        
        // Update the display with leading zeros
        const daysElement = document.getElementById('days');
        const hoursElement = document.getElementById('hours');
        const minutesElement = document.getElementById('minutes');
        const secondsElement = document.getElementById('seconds');
        
        if (daysElement && hoursElement && minutesElement && secondsElement) {
            daysElement.textContent = days.toString().padStart(2, '0');
            hoursElement.textContent = hours.toString().padStart(2, '0');
            minutesElement.textContent = minutes.toString().padStart(2, '0');
            secondsElement.textContent = seconds.toString().padStart(2, '0');
        } else {
            console.error('Countdown elements not found:', { daysElement, hoursElement, minutesElement, secondsElement });
        }
    }
    
    // Update immediately and then every second
    updateTimer();
    setInterval(updateTimer, 1000);
}

// Add some interactive effects
function addInteractivity() {
    // Add hover effects to countdown items
    const countdownItems = document.querySelectorAll('.countdown-item');
    
    countdownItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    

}

// Add floating animation to spheres
function addSphereAnimations() {
    const spheres = document.querySelectorAll('.sphere');
    
    spheres.forEach((sphere, index) => {
        // Add different animation delays for staggered effect
        sphere.style.animation = `float 6s ease-in-out infinite`;
        sphere.style.animationDelay = `${index * 0.5}s`;
    });
    
    // Add the floating keyframes to the document
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translateY(0px);
            }
            50% {
                transform: translateY(-20px);
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize everything when the page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing countdown...');
    updateCountdown();
    addInteractivity();
    addSphereAnimations();
    
    // Add a subtle entrance animation
    const content = document.querySelector('.content');
    content.style.opacity = '0';
    content.style.transform = 'translateY(30px)';
    content.style.transition = 'opacity 1s ease, transform 1s ease';
    
    setTimeout(() => {
        content.style.opacity = '1';
        content.style.transform = 'translateY(0)';
    }, 300);
});

// Optional: Add a custom launch date input
function setCustomLaunchDate() {
    const customDate = prompt('Enter your launch date (YYYY-MM-DD):', '2024-12-31');
    if (customDate) {
        try {
            const newDate = new Date(customDate + 'T23:59:59');
            if (!isNaN(newDate.getTime())) {
                // Store the custom date in localStorage
                localStorage.setItem('customLaunchDate', newDate.toISOString());
                // Reload the countdown
                location.reload();
            } else {
                alert('Invalid date format. Please use YYYY-MM-DD');
            }
        } catch (error) {
            alert('Invalid date. Please try again.');
        }
    }
}

// Add a hidden button to trigger custom date (you can remove this in production)
document.addEventListener('keydown', function(e) {
    // Press 'D' key to set custom date (for testing purposes)
    if (e.key === 'd' || e.key === 'D') {
        setCustomLaunchDate();
    }
});
