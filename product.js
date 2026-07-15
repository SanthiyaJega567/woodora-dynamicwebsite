// living room page 
// product section 
const tabs = document.querySelectorAll(".tab-btn");
const panels = document.querySelectorAll(".tab-panel");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    const target = tab.dataset.tab;
    panels.forEach(panel => {
      panel.classList.remove("active");
      if(panel.id === target) panel.classList.add("active");
    });
  });
});


// customer insperition 
document.addEventListener("DOMContentLoaded", function () {
  const track = document.querySelector(".woodora-carousel-track");
  const prevBtn = document.querySelector(".woodora-carousel-btn.prev");
  const nextBtn = document.querySelector(".woodora-carousel-btn.next");
  const items = document.querySelectorAll(".woodora-carousel-item");

  let currentIndex = 0;

  function updateCarousel() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % items.length;
    updateCarousel();
  });

  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + items.length) % items.length;
    updateCarousel();
  });
});

// bedroom 
// all feature collection 
// IMAGE NAMES (your images must be in the same folder as HTML)
const bedImages = ["bedroom1.jpg","bedroom2.jpg","bedroom3.jpg","bedroom4.jpg","bedroom5.jpg"];
const wardrobeImages = ["wardrobe1.jpg","wardrobe2.jpg","wardrobe3.jpg","wardrobe4.jpg","wardrobe5.jpg"];

let bedIndex = 0;
let wardrobeIndex = 0;

const bedImg = document.getElementById("bed-img");
const wardrobeImg = document.getElementById("wardrobe-img");

function fadeImage(imgElement, newSrc){
  imgElement.classList.add("fade-out");
  setTimeout(()=>{
    imgElement.src = newSrc;
    imgElement.classList.remove("fade-out");
  }, 300);
}

document.getElementById("bed-btn").addEventListener("click", ()=>{
  bedIndex++;
  if(bedIndex >= bedImages.length) bedIndex = 0;
  fadeImage(bedImg, bedImages[bedIndex]);
});

document.getElementById("wardrobe-btn").addEventListener("click", ()=>{
  wardrobeIndex++;
  if(wardrobeIndex >= wardrobeImages.length) wardrobeIndex = 0;
  fadeImage(wardrobeImg, wardrobeImages[wardrobeIndex]);
});

    
 


// dining room section 
// Sample product data
const diningProducts = {
  tables: [
    { name: "Teak Wood Table", price: "$250", img: "diningtable1.jpg" },
    { name: "Round Glass Table", price: "$300", img: "diningtable2.jpg" },
    { name: "Classic Dining Table", price: "$200", img: "diningtables3.jpg" }
  ],
  chairs: [
    { name: "Wooden Chair", price: "$75", img: "diningchair1.jpg" },
    { name: "Modern Dining Chair", price: "$90", img: "diningchair2.jpg" },
    { name: "Comfort Leather Chair", price: "$120", img: "diningchair3.jpg" }
  ],
  fullset: [
    { name: "4 Seater Dining Set", price: "$500", img: "diningset1.jpg" },
    { name: "6 Seater Dining Set", price: "$750", img: "diningset2.jpg" },
    { name: "Luxury Dining Set", price: "$1200", img: "diningset3.jpg" }
  ]
};

// Function to load products dynamically
function showDiningProducts(category) {
  const container = document.getElementById("dining-product-list");
  container.innerHTML = "";

  diningProducts[category].forEach(product => {
    const productHTML = `
      <div class="dining-product">
        <img src="${product.img}" alt="${product.name}">
        <h4>${product.name}</h4>
        <span>${product.price}</span>
      </div>
    `;
    container.innerHTML += productHTML;
  });
}

// accessories section 
// office setup section 
/* Preloader after 3second adding none class and removing preloader*/
setTimeout(function(){ 
   document.getElementById("loading").classList.add("none");
}, 3000);
 

// dining section 
// Office Stories Carousel
let currentStory = 0;
const stories = document.querySelectorAll(".story");

function showStory(index) {
  stories.forEach((story, i) => {
    story.classList.remove("active");
    if (i === index) story.classList.add("active");
  });
}

function nextStory() {
  currentStory = (currentStory + 1) % stories.length;
  showStory(currentStory);
}

function prevStory() {
  currentStory = (currentStory - 1 + stories.length) % stories.length;
  showStory(currentStory);
}

// Auto play
setInterval(nextStory, 5000);





// ====== Furniture Customization JS ======





// dining section 
// dining section produtc section js file 
// Example data for demonstration
const diningData = {
  tables: [
    { img: "diningimgae1.jpg", name: "Classic Table", price: "$350" },
    { img: "diningimgae1.jpg", name: "Modern Table", price: "$400" }
  ],
  chairs: [
    { img: "diningimage2.jpg", name: "Wooden Chair", price: "$120" },
    { img: "diningimage2.jpg", name: "Cushioned Chair", price: "$150" }
  ],
  fullset: [
    { img: "diningimage3.jpg", name: "Full Dining Set", price: "$800" },
    { img: "diningimage3.jpg", name: "Luxury Dining Set", price: "$1200" }
  ]
};

function showDiningProducts(category) {
  const container = document.getElementById("dining-product-list");
  container.innerHTML = ""; // Clear previous content

  if (diningData[category]) {
    diningData[category].forEach(item => {
      const product = document.createElement("div");
      product.classList.add("dining-product");
      product.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <h4>${item.name}</h4>
        <span>${item.price}</span>
      `;
      container.appendChild(product);
    });
  }
}

// Load default category on page load
document.addEventListener("DOMContentLoaded", () => {
  showDiningProducts("tables");
});
// dinig product section 
// Toggle wish heart
function toggleActiveClass(element) {
  element.classList.toggle("woodora-active");
}

const wishBtns = document.querySelectorAll(".woodora-wish");
wishBtns.forEach((btn) => {
  btn.addEventListener("click", () => toggleActiveClass(btn));
});



// model popup 
document.getElementById("enquiryForm").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Thank you! Your enquiry has been submitted.");
  // Close modal after submit
  const modal = bootstrap.Modal.getInstance(document.getElementById('enquiryModal'));
  modal.hide();
  // Reset form
  this.reset();
});
