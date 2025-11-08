fetch("../footer/footer.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("footer-area").innerHTML = data;
    })
    .catch(err => console.error('Failed to load nav-bar:', err));