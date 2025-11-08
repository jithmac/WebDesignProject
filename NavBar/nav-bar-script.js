// fetch the nav partial from the Destination folder (path is relative to the current page)
fetch("../NavBar/nav-bar.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("nav-bar").innerHTML = data;
    })
    .catch(err => console.error('Failed to load nav-bar:', err));

