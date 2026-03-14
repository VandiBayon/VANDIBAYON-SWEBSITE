// WAIT UNTIL PAGE LOADS
document.addEventListener("DOMContentLoaded", function () {

  //  CONTACT FORM VALIDATION

  const form = document.querySelector("form");

  if (form) {
    form.addEventListener("submit", function (event) {

      const name = form.querySelector("input[type='text']");
      const email = form.querySelector("input[type='email']");
      const message = form.querySelector("textarea");

      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        alert("Please fill in all required fields.");
        event.preventDefault();
      } else {
        alert("Message sent successfully! (Demo only)");
        event.preventDefault();
      }
    });
  }


  //  ACTIVE NAVIGATION LINK

  const navLinks = document.querySelectorAll(".navbar a");

  navLinks.forEach(link => {
    if (link.href === window.location.href) {
      link.style.color = "#ffcc00";
      link.style.fontWeight = "bold";
    }
  });



  //  GALLERY IMAGE CLICK EFFECT

  const galleryImages = document.querySelectorAll(".gallery-item img");

  if (galleryImages.length > 0) {
    galleryImages.forEach(image => {
      image.addEventListener("click", function () {
        alert("Image preview feature coming soon!");
      });
    });
  }

  //  SCROLL TO TOP BUTTON

  const topBtn = document.querySelector("#topBtn");

  if (topBtn) {

    window.addEventListener("scroll", function () {
      if (window.scrollY > 300) {
        topBtn.style.display = "block";
      } else {
        topBtn.style.display = "none";
      }
    });

    topBtn.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });

  }

});