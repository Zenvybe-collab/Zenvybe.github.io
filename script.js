let current = 0;
const slides = document.querySelectorAll(".Slide");
function nextSlide () {
  slides[current].classList.remove("active");
  current++; 
  if (current >= slides.length) {
    current = slides.length - 1;
  }
  slides[current].classList.add("active");
  if (current === slides.length - 1) 
}
