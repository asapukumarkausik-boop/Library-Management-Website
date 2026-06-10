// about.js - Statistics counter animation
document.addEventListener('DOMContentLoaded', function() {
    // Get the book count from your books array (you'll need to import it)
    const totalBooks = 64; // Replace with actual book count from your data
    const totalSubjects = 7; // Fantasy, Sci-Fi, Thriller, Romance, Self-Help, Classic, Math
    const baseUsers = 1250; // Base number of users
    
    // Function to animate counting
    function animateCount(elementId, targetNumber) {
      const element = document.getElementById(elementId);
      const duration = 2000; // Animation duration in ms
      const frameDuration = 1000 / 60; // 60 fps
      const totalFrames = Math.round(duration / frameDuration);
      const easeOutQuad = t => t * (2 - t); // Easing function
      
      let frame = 0;
      const counter = setInterval(() => {
        frame++;
        const progress = easeOutQuad(frame / totalFrames);
        const currentNumber = Math.round(targetNumber * progress);
        
        element.textContent = currentNumber.toLocaleString();
        
        if (frame === totalFrames) {
          clearInterval(counter);
        }
      }, frameDuration);
    }
    
    // Generate a random user count between 1200-1500
    const randomUsers = baseUsers + Math.floor(Math.random() * 300);
    
    // Start animations with slight delay between each
    setTimeout(() => animateCount('bookCount', totalBooks), 300);
    setTimeout(() => animateCount('subjectCount', totalSubjects), 600);
    setTimeout(() => animateCount('userCount', randomUsers), 900);
  });