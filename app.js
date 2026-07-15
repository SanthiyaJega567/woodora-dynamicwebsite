// (Optional) Add animation on scroll
document.addEventListener("scroll", function () {
  const images = document.querySelectorAll(".about-images img");
  images.forEach((img) => {
    const rect = img.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      img.classList.add("visible");
    }
  });
});

// gallery section 

document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".video-track");
  const clone = track.innerHTML;
  track.innerHTML += clone; // duplicate videos for smooth loop
});

 
// product categories setcion 
// Optional JS if you want auto-slide speed adjustment
const productCarousel = document.querySelector('#productCarousel');
const carousel = new bootstrap.Carousel(productCarousel, {
  interval: 3000, // 3 seconds
  ride: 'carousel'
});


document.addEventListener("DOMContentLoaded", function () {
  const track = document.querySelector('.video-track');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');

  const videoItems = document.querySelectorAll('.video-item');
  if (!videoItems.length) return; // safety check

  const itemWidth = videoItems[0].offsetWidth + 10; // 10px gap
  let currentPosition = 0;

  prevBtn.addEventListener('click', () => {
    if (currentPosition < 0) {
      currentPosition += itemWidth * 3; // move 3 videos per click
      if (currentPosition > 0) currentPosition = 0;
      track.style.transform = `translateX(${currentPosition}px)`;
    }
  });

  nextBtn.addEventListener('click', () => {
    const maxPosition = -(itemWidth * (videoItems.length - 4)); // 4 visible items
    if (currentPosition > maxPosition) {
      currentPosition -= itemWidth * 3;
      if (currentPosition < maxPosition) currentPosition = maxPosition;
      track.style.transform = `translateX(${currentPosition}px)`;
    }
  });
});


// popup model form 
document.getElementById("enquiryForm").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Thank you! Your enquiry has been submitted.");
  // Close modal after submit
  const modal = bootstrap.Modal.getInstance(document.getElementById('enquiryModal'));
  modal.hide();
  // Reset form
  this.reset();
});

// testimonials section 
$(document).ready(function(){
    $("#testimonial-slider").owlCarousel({
        items:3,
        itemsDesktop:[1000,3],
        itemsDesktopSmall:[979,2],
        itemsTablet:[768,2],
        itemsMobile:[650,1],
        pagination:true,
        autoPlay:true
    });
});