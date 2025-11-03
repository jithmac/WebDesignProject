const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Add the "show" class when visible
      entry.target.classList.add('show');
      // Optional: stop observing once it's visible
      observer.unobserve(entry.target);
    }
  });
});

// Select all elements to observe
const elements = document.querySelectorAll('.description-paragraph h3');

// Start observing each
elements.forEach(element => observer.observe(element));



//Paragraph Scroll Effect
const paragraph = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
});

const paragraphs = document.querySelectorAll('.description-paragraph');

paragraphs.forEach(paragraph => observer.observe(paragraph));