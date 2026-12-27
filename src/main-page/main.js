const toggleBtn = document.querySelector('.toggle-btn');
const content = document.querySelector('.content');
const toggle = document.getElementById('darkModeToggle');
const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)").matches;
const pointer = document.getElementById("pointer");
const mainSection = document.getElementById("main-section");

toggleBtn.addEventListener('click', () => {
  if (content.style.height === '0px' || content.style.height == "") {
    content.style.height = content.scrollHeight + 'px';
    toggleBtn.style.borderBottom = "2px solid";
    pointer.style.transform = "rotate(90deg)";
  } else {
    content.style.height = '0px';
    toggleBtn.style.border = "none";
    pointer.style.transform = "rotate(-90deg)";
  }
});

window.addEventListener('resize', () => {
  if (content.style.height !== '0px' && content.style.height) {

    content.style.height = 'auto';
    content.style.height = content.scrollHeight + 'px';
  }
});

if (prefersDarkScheme) {
  document.body.classList.add('dark-mode');
  mainSection.classList.add('dark-section');
  toggle.checked = true;
}

toggle.addEventListener('change', function () {
  if (this.checked) {
    document.body.classList.add('dark-mode');
    mainSection.classList.add('dark-section');
  } else {
    document.body.classList.remove('dark-mode');
    mainSection.classList.remove('dark-section');
  }
});

(function() {
  const buttons = document.querySelectorAll(".toggle-btn");

  buttons.forEach(button => {
    ["mouseenter", "mouseout"].forEach(evt => {
      button.addEventListener(evt, e => {
        let parentOffset = button.getBoundingClientRect(),
            relX = e.pageX - parentOffset.left,
            relY = e.pageY - parentOffset.top;

        const span = button.getElementsByTagName("span");

        span[0].style.top = relY + "px";
        span[0].style.left = relX + "px";
      });
    });
  });
})();
