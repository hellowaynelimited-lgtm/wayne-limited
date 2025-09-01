// Typewriter effect for "Wayne Limited"
document.addEventListener('DOMContentLoaded', function () {
  const text = "Wayne Limited";
  const typewriter = document.getElementById("typewriter");
  let i = 0;
  function type() {
    if (i < text.length) {
      typewriter.textContent += text.charAt(i);
      i++;
      setTimeout(type, 100);
    }
  }
  type();

  // Dynamic hero subtitle text cycling
  const words = ["Digital Marketing", "AI Automation", "Website Development"];
  let j = 0;
  let dynamicText = document.getElementById('dynamic-text');
  function showWord() {
    dynamicText.textContent = words[j];
    j = (j + 1) % words.length;
    setTimeout(showWord, 1700);
  }
  showWord();
});

// Reveal sections on scroll
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    if (elementTop < windowHeight - 60) {
      reveals[i].classList.add('revealed');
    }
  }
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('DOMContentLoaded', revealOnScroll);

// Smooth anchor scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});