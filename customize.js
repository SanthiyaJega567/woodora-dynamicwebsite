// ====== Furniture Customization JS ======

// Image mapping for each product and color
const productImages = {
  sofa: {
    red:'images/sofa-red.jpg', orange:'images/sofa-orange.jpg', yellow:'images/sofa-yellow.jpg',
    green:'images/sofa-green.jpg', cyan:'images/sofa-cyan.jpg', blue:'images/sofa-blue.jpg',
    violet:'images/sofa-violet.jpg', pink:'images/sofa-pink.jpg', brown:'images/sofa-brown.jpg',
    white:'images/sofa-white.jpg', black:'images/sofa-black.jpg', gray:'images/sofa-gray.jpg'
  },
  chair: {
    red:'images/chair-red.jpg', orange:'images/chair-orange.jpg', yellow:'images/chair-yellow.jpg',
    green:'images/chair-green.jpg', cyan:'images/chair-cyan.jpg', blue:'images/chair-blue.jpg',
    violet:'images/chair-violet.jpg', pink:'images/chair-pink.jpg', brown:'images/chair-brown.jpg',
    white:'images/chair-white.jpg', black:'images/chair-black.jpg', gray:'images/chair-gray.jpg'
  },
  table: {
    red:'images/table-red.jpg', orange:'images/table-orange.jpg', yellow:'images/table-yellow.jpg',
    green:'images/table-green.jpg', cyan:'images/table-cyan.jpg', blue:'images/table-blue.jpg',
    violet:'images/table-violet.jpg', pink:'images/table-pink.jpg', brown:'images/table-brown.jpg',
    white:'images/table-white.jpg', black:'images/table-black.jpg', gray:'images/table-gray.jpg'
  },
  bed: {
    red:'images/bed-red.jpg', orange:'images/bed-orange.jpg', yellow:'images/bed-yellow.jpg',
    green:'images/bed-green.jpg', cyan:'images/bed-cyan.jpg', blue:'images/bed-blue.jpg',
    violet:'images/bed-violet.jpg', pink:'images/bed-pink.jpg', brown:'images/bed-brown.jpg',
    white:'images/bed-white.jpg', black:'images/bed-black.jpg', gray:'images/bed-gray.jpg'
  },
  wardrobe: {
    red:'images/wardrobe-red.jpg', orange:'images/wardrobe-orange.jpg', yellow:'images/wardrobe-yellow.jpg',
    green:'images/wardrobe-green.jpg', cyan:'images/wardrobe-cyan.jpg', blue:'images/wardrobe-blue.jpg',
    violet:'images/wardrobe-violet.jpg', pink:'images/wardrobe-pink.jpg', brown:'images/wardrobe-brown.jpg',
    white:'images/wardrobe-white.jpg', black:'images/wardrobe-black.jpg', gray:'images/wardrobe-gray.jpg'
  }
};

// Wait until DOM fully loaded
document.addEventListener('DOMContentLoaded', function() {

  // Customize button functionality
  document.querySelectorAll('.furn-card').forEach(card => {
    const customizeBtn = card.querySelector('.furn-customize-btn');
    const productType = card.dataset.product;
    const imageElem = card.querySelector('.furn-card-image');
    const previewText = card.querySelector('.furn-preview-text');

    // Smooth transition for image
    imageElem.style.transition = "transform 0.3s ease, opacity 0.4s ease";

    customizeBtn.addEventListener('click', () => {
      const color = card.querySelector('.furn-color-select').value;
      const wood = card.querySelector('.furn-wood-select').value;
      const size = card.querySelector('.furn-size-select').value;

      // Smooth fade-out then fade-in for image
      imageElem.style.opacity = 0;
      setTimeout(() => {
        if(productImages[productType] && productImages[productType][color]){
          imageElem.src = productImages[productType][color];
        }
        imageElem.style.opacity = 1;
      }, 200);

      // Update preview text
      previewText.innerHTML = `
        <strong>Color:</strong> ${color.charAt(0).toUpperCase()+color.slice(1)}<br>
        <strong>Wood:</strong> ${wood.charAt(0).toUpperCase()+wood.slice(1)}<br>
        <strong>Size:</strong> ${size.charAt(0).toUpperCase()+size.slice(1)}
      `;
    });
  });

  // ===== Scroll fade-in animation =====
  const cards = document.querySelectorAll('.furn-card');

  function checkCards() {
    const triggerBottom = window.innerHeight * 0.85;
    cards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < triggerBottom) {
        card.classList.add('visible');
      }
    });
  }

  // Run once and on scroll
  window.addEventListener('scroll', checkCards);
  checkCards();

});
