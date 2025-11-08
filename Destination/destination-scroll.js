const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Add the "show" class when visible
      setTimeout(() => {
        entry.target.classList.add('show');
      }, 300);
      
      // Optional: stop observing once it's visible
      observer.unobserve(entry.target);
    }
  });
});

// Select all elements to observe
const elements = document.querySelectorAll('.destination');
// Start observing each
elements.forEach(element => observer.observe(element));


const textobserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Add the "show" class when visible
      setTimeout(() => {
        entry.target.classList.add('show');
      }, 300);
      
      // Optional: stop observing once it's visible
      observer.unobserve(entry.target);
    }
  });
});

// Select all elements to observe
const texts = document.querySelectorAll('.description');
// Start observing each
texts.forEach(text => textobserver.observe(text));