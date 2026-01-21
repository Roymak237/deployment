// script.js - JavaScript for Edu Papers Portfolio & Download Site

document.addEventListener('DOMContentLoaded', function() {
    const downloadBtn = document.getElementById('downloadBtn');

    downloadBtn.addEventListener('click', function(event) {
        // Optional: Add confirmation dialog
        const confirmDownload = confirm('Are you sure you want to download the Edu Papers APK? Make sure your device allows installation from unknown sources.');
        
        if (!confirmDownload) {
            event.preventDefault();
        } else {
            // Optional: Track download (you can integrate with analytics here)
            console.log('APK download initiated');
        }
    });

    // Optional: Add some animation or interactivity
    downloadBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });

    downloadBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });

    // Smooth scrolling for navigation (if added later)
    // Add any additional interactive features here

    // Video background handling
    const video = document.getElementById('background-video');
    video.addEventListener('loadeddata', function() {
        // Video is ready to play
        console.log('Background video loaded');
    });

    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe team members and sections
    document.querySelectorAll('.team-member, .app-info, .download-section').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
