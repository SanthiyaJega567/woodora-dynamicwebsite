document.addEventListener('DOMContentLoaded', function () {


  // Breadcrumb animation
  const breadcrumb = document.querySelector(".breadcrumb-content");
  if(breadcrumb){
    breadcrumb.style.opacity="0";
    breadcrumb.style.transform="translateY(20px)";
    setTimeout(()=> {
      breadcrumb.style.transition="all 0.8s ease";
      breadcrumb.style.opacity="1";
      breadcrumb.style.transform="translateY(0)";
    },200);
  }

  // IntersectionObserver reveal for about/hero sections
  const revealElements = document.querySelectorAll('.woodora-reveal');
  revealElements.forEach(el => el.classList.remove('woodora-show'));
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('woodora-show');
          obs.unobserve(entry.target);
        }
      });
    },{ threshold:0.12 });
    revealElements.forEach(e => io.observe(e));
  } else {
    revealElements.forEach(e => e.classList.add('woodora-show'));
  }

  // "Why we are best" modal content
  var brModal = document.getElementById('brModal');
  if(brModal){
    brModal.addEventListener('show.bs.modal', function(event){
      var button = event.relatedTarget;
      var title = button.getAttribute('data-title') || 'Details';
      var modalTitle = brModal.querySelector('.modal-title');
      var modalBody = brModal.querySelector('.modal-body');
      modalTitle.textContent = title;
      var defaultText = {
        'Briefing':'Our briefing process focuses on understanding the client’s needs & design vision — we document scope, materials and timelines.',
        'Processing':'Processing covers the production stage: precision cutting, frame building and quality control to ensure durability.',
        'Finishing':'Finishing is the final layer: stain, upholstery and surface treatments that deliver the final look and longevity.'
      };
      modalBody.innerHTML = '<p>' + (defaultText[title] || 'More information about ' + title + ' — replace with your real content.') + '</p>';
    });
  }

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


// mission and vission 
// Mission & Vision Animation
document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".mv-card");

  cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.classList.add("active");
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("active");
    });
  });
});

// leadership section 
(function() {
  const carousel = document.getElementById('teamCarousel');
  if(!carousel) return;

  // Duplicate the content so we can translate -50% smoothly
  const originalHTML = carousel.innerHTML;
  carousel.innerHTML += originalHTML; // duplicate

  // Wait until images load to measure widths
  const imgs = carousel.querySelectorAll('img');
  let imagesLoaded = 0;
  const totalImages = imgs.length;

  if(totalImages === 0) {
    startCarousel();
  } else {
    imgs.forEach(img => {
      if (img.complete) {
        imagesLoaded++;
        if (imagesLoaded === totalImages) startCarousel();
      } else {
        img.addEventListener('load', () => {
          imagesLoaded++;
          if (imagesLoaded === totalImages) startCarousel();
        });
        img.addEventListener('error', () => {
          imagesLoaded++;
          if (imagesLoaded === totalImages) startCarousel();
        });
      }
    });
  }

  function startCarousel() {
    // Measure width of the first half (original track)
    // We rely on duplicated content: total scroll distance = width of original items
    // To find that, sum widths of first N cards (where N is original count)
    const cards = carousel.querySelectorAll('.team-card');
    const originalCount = cards.length / 2;
    let totalWidth = 0;
    for (let i = 0; i < originalCount; i++) {
      const rect = cards[i].getBoundingClientRect();
      totalWidth += rect.width + parseFloat(getComputedStyle(cards[i]).marginRight || 0);
    }

    // If measurement failed or zero, fallback to using container width * 2
    if (!totalWidth || !isFinite(totalWidth)) {
      totalWidth = carousel.offsetWidth / 2 || 1000;
    }

    // Decide duration based on width (pixels) so speed feels consistent.
    // speedPxPerSec = e.g., 80 px/sec on desktop (adjust if you want faster/slower)
    const speedPxPerSec = 80;
    const durationSec = Math.max(8, Math.round(totalWidth / speedPxPerSec)); // min 8s
    const durationStr = `${durationSec}s`;

    // Set CSS variable and add class to start animation
    carousel.style.setProperty('--scroll-duration', durationStr);
    carousel.classList.add('auto-scroll');

    // Pause on hover (desktop)
    carousel.addEventListener('mouseenter', () => {
      carousel.style.animationPlayState = 'paused';
    });
    carousel.addEventListener('mouseleave', () => {
      carousel.style.animationPlayState = 'running';
    });

    // For touch devices: pause on touchstart, resume after touchend + small delay
    let touchTimer = null;
    carousel.addEventListener('touchstart', () => {
      carousel.style.animationPlayState = 'paused';
      if (touchTimer) clearTimeout(touchTimer);
    }, { passive: true });

    carousel.addEventListener('touchend', () => {
      // resume after 1s to allow swipe interactions
      if (touchTimer) clearTimeout(touchTimer);
      touchTimer = setTimeout(() => {
        carousel.style.animationPlayState = 'running';
      }, 1000);
    }, { passive: true });

    // If the carousel is partially off-screen or user navigated away, browsers may throttle.
    // Keep animation running when the page is visible:
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        carousel.style.animationPlayState = 'paused';
      } else {
        carousel.style.animationPlayState = 'running';
      }
    });
  }
})();

// leadership section 
const track = document.querySelector('.carousel-track');
track.innerHTML += track.innerHTML; // duplicate for infinite slide

