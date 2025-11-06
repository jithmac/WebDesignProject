document.addEventListener('DOMContentLoaded', function(){
    const navBar = document.querySelector('.nav-bar');
    const links = document.querySelectorAll('.nav-bar .links a');

    document.addEventListener('scroll', function(){
        if (scrollY > 0){
            navBar.classList.add('scroll');
            links.forEach(function(link) {
                link.style.color = 'black';
            });
        } else {
            navBar.classList.remove('scroll');
            links.forEach(function(link) {
                link.style.color = 'white';
            });
        }

    });
});