const slides = document.querySelectorAll('.slide');
let index = 0;

setInterval(() => {
  slides[index].classList.remove('active');
  index = (index + 1) % slides.length;
  slides[index].classList.add('active');
}, 5000);

// Sticky header on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  header.classList.toggle("scrolled", window.scrollY > 50);
});
// Select all timeline items
  const timelineItems = document.querySelectorAll(".timeline-item");

  // Intersection Observer setup
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target); // Animate once
        }
      });
    },
    { threshold: 0.2 }
  );

  // Observe each item
  timelineItems.forEach((item) => {
    observer.observe(item);
  });
  const partners = {
    1: { 
      name: "AgriTech Solutions", 
      logo: "assets/demo-logo.png",
      details: "Leaders in smart farming technology and IoT-based solutions for agriculture.", 
      review: "“AgriTech helped us boost crop yield by 30%. Truly innovative solutions!”", 
      stars: 5 
    },
    2: { 
      name: "GreenGrow Ltd.", 
      logo: "assets/demo-logo.png",
      details: "Pioneers in organic farming and sustainable practices worldwide.", 
      review: "“GreenGrow products are the best for healthy and sustainable farming.”", 
      stars: 4 
    },
    3: { 
      name: "FarmNet Global", 
      logo: "assets/demo-logo.png",
      details: "A global network connecting farmers with buyers using digital platforms.", 
      review: "“FarmNet connected us to global markets. Our sales doubled!”", 
      stars: 4 
    },
    4: { 
      name: "EcoHarvest", 
      logo: "assets/demo-logo.png",
      details: "Specialists in renewable energy and eco-friendly agricultural methods.", 
      review: "“EcoHarvest’s solar-powered systems reduced our costs by 40%.”", 
      stars: 5 
    }
  };

  const modal = document.getElementById("partnerModal");
  const closeBtn = document.querySelector(".modal .close");
  const partnerLogo = document.getElementById("partnerLogo");
  const partnerName = document.getElementById("partnerName");
  const partnerDetails = document.getElementById("partnerDetails");
  const partnerReview = document.getElementById("partnerReview");
  const partnerStars = document.getElementById("partnerStars");

  document.querySelectorAll(".partner").forEach(p => {
    p.addEventListener("click", () => {
      const id = p.dataset.partner;
      const data = partners[id];

      partnerLogo.src = data.logo;
      partnerName.textContent = data.name;
      partnerDetails.textContent = data.details;
      partnerReview.textContent = data.review;
      partnerStars.innerHTML = "★".repeat(data.stars) + "☆".repeat(5 - data.stars);

      modal.style.display = "flex";
    });
  });

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

  window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
 }
 });
