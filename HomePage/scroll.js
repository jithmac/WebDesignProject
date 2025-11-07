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


//small images scroll effect
const simgs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('show');
      }, 1000);
      
      observer.unobserve(entry.target);
    }
  });
});

const imgs = document.querySelectorAll('.description .imgs img');

imgs.forEach(img =>observer.observe(img));


  //description img scroll
const desimg = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
});

const desimgs = document.querySelectorAll('.description-img');
desimgs.forEach(desimg => observer.observe(desimg));


const linkBoxObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            linkBoxObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

const linkBoxes = document.querySelectorAll('.links-boxes');
linkBoxes.forEach(box => linkBoxObserver.observe(box));