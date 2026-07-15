// accessories section product section 
// Tab switching logic
const tabButtons = document.querySelectorAll(".tab-button");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(button => {
  button.addEventListener("click", () => {
    // remove active from all
    tabButtons.forEach(btn => btn.classList.remove("active"));
    tabContents.forEach(content => content.classList.remove("active"));

    // add active to clicked
    button.classList.add("active");
    document.getElementById(button.dataset.tab).classList.add("active");
  });
});
