document.getElementById("viewContactBtn").addEventListener("click", function (event) {
    event.preventDefault(); // stops link navigation
    document.getElementById("contactInfo").style.display = "block";
});