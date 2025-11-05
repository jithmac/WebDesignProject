document.addEventListener('DOMContentLoaded', function(){
    let navBar = document.querySelector('.nav-bar');
    let links = document.querySelectorAll('.nav-bar .links a');


    document.addEventListener('scroll', function(){
        if (scrollY > 100){
            navBar.classList.add('nav-bar-scroll');
        
            links.forEach(function(link) {
                link.style.color = 'black';
            });
        } else {
            navBar.classList.remove('nav-bar-scroll');

            links.forEach(function(link) {
                link.style.color = 'white';
            });
        }

    });
});