document.getElementById("contactBtn").addEventListener("click", function() {
  alert("Thank you for contacting Maarifa Tech Solutions!\nEmail contact: Maarifatech@gmail.com");
});

document.getElementById("learnMore").addEventListener("click", function() {
  window.scrollTo({
    top: document.getElementById("about").offsetTop,
    behavior: "smooth"
  });
});