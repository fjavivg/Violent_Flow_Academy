// Mobile menu + year
const burger = document.getElementById("burger");
const mobile = document.getElementById("mobile");
const year = document.getElementById("year");
const hero = document.querySelector(".hero--bg");

if (year) year.textContent = new Date().getFullYear();

function closeMobileMenu() {
  if (!mobile || !burger) return;
  mobile.hidden = true;
  burger.setAttribute("aria-expanded", "false");
}

burger?.addEventListener("click", () => {
  if (!mobile || !burger) return;
  const isOpen = mobile.hidden === false;
  mobile.hidden = isOpen;
  burger.setAttribute("aria-expanded", String(!isOpen));
});

mobile?.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", closeMobileMenu);
});

// HERO background rotator (uses your images)
const heroImages = [
  'url("assets/team/Varela.png")',
  'url("assets/team/Faraona.png")',
  'url("assets/team/Paddy.png")',
];

let heroIndex = 0;

function setHeroBackground(nextIndex) {
  if (!hero) return;

  hero.style.setProperty("--hero-bg", heroImages[nextIndex]);

  // trigger fade animation
  hero.classList.remove("hero--fade");
  // eslint-disable-next-line no-unused-expressions
  hero.offsetHeight; // reflow
  hero.classList.add("hero--fade");
}

// initial background
setHeroBackground(heroIndex);

// rotate every 5 seconds
setInterval(() => {
  heroIndex = (heroIndex + 1) % heroImages.length;
  setHeroBackground(heroIndex);
}, 5000);