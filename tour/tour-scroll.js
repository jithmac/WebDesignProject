const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Add the "show" class when visible
      setTimeout(() => {
        entry.target.classList.add('show');
      }, 500);
      
      // Optional: stop observing once it's visible
      observer.unobserve(entry.target);
    }
  });
});

// Select all elements to observe
const elements = document.querySelectorAll('.hotel-container');

// Start observing each
elements.forEach(element => observer.observe(element));



const guideobserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('show');
      }, 500);
      observer.unobserve(entry.target);
    }
  });
});

const guides = document.querySelectorAll('.guider');

guides.forEach(guide => guideobserver.observe(guide));