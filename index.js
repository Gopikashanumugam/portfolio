const steps = document.querySelectorAll('.step');

steps.forEach((el, index) => {
  setTimeout(() => {
    el.classList.add('show');
  }, index * 2000); // 2 seconds delay between each step
});