// Hamburger menu toggle
function toggleMenu() {
  const navMenu = document.getElementById("nav-menu");
  const hamburger = document.getElementById("hamburger");

  navMenu.classList.toggle("active");
  hamburger.classList.toggle("active");
}

function closeMenu() {
  const navMenu = document.getElementById("nav-menu");
  const hamburger = document.getElementById("hamburger");
  navMenu.classList.remove("active");
  hamburger.classList.remove("active");
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Simple form submission handler
function submitForm(e) {
  e.preventDefault();
  alert("Thank you for your message! We will get back to you soon.");
  document.querySelector(".contact-form").reset();
}

// Basic lightbox functionality
function openLightbox(projectId) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  // In a real website, you'd have actual project images
  const projectImages = {
    project1:
      "./images/ModernLivingRoom.jpeg",
    project2:
      "./images/cozy-bedroom.jpg",
    project3:
      "./images/Elegant_Kitchen.jpg",
    project4:
      "./images/Home_Office.avif",
    project5:
      "./images/pooja_room.avif",
    project6:
      "./images/entrance_Hall.jpg"
  };

  lightboxImg.src = projectImages[projectId];
  lightbox.style.display = "block";
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}



