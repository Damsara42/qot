// player.js - UPDATED VERSION
document.addEventListener('DOMContentLoaded', function() {
    initializeVideoPlayer();
});

function initializeVideoPlayer() {
    // Initialize Plyr when modal opens
    const videoModal = document.getElementById('video-modal');
    const videoCta = document.querySelector('.hero__cta');
    
    if (videoCta && videoModal) {
        videoCta.addEventListener('click', function(e) {
            e.preventDefault();
            const videoId = this.getAttribute('data-video-id');
            openVideoModal(videoId);
        });
    }
}

function openVideoModal(videoId) {
    const modal = document.getElementById('video-modal');
    const playerContainer = document.getElementById('player');
    
    if (!playerContainer) {
        console.error('Player container not found');
        return;
    }
    
    // Show modal first
    modal.classList.add('active');
    
    // Clear any existing player
    if (window.player) {
        window.player.destroy();
        window.player = null;
    }
    
    // Update the embed ID
    playerContainer.setAttribute('data-plyr-embed-id', videoId);
    
    // Initialize new player
    window.player = new Plyr('#player', {
        controls: ['play', 'progress', 'current-time', 'mute', 'volume', 'fullscreen'],
        keyboard: { focused: true, global: true },
        autoplay: true,
        muted: false,
        hideControls: false
    });
    
    // Handle player ready event
    window.player.on('ready', function() {
        console.log('Player is ready');
        // Try to play the video
        window.player.play().catch(function(error) {
            console.log('Autoplay failed, user interaction required:', error);
            // Show play button for user to click
        });
    });
    
    // Handle errors
    window.player.on('error', function(error) {
        console.error('Player error:', error);
    });
}