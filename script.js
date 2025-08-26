// 语言切换
let currentLang = "zh";
document.getElementById("lang-toggle").addEventListener("click", () => {
  const elements = document.querySelectorAll("[data-zh]");
  currentLang = currentLang === "zh" ? "en" : "zh";

  elements.forEach(el => {
    el.textContent = el.getAttribute(`data-${currentLang}`);
  });

  document.getElementById("lang-toggle").textContent = currentLang === "zh" ? "EN" : "中";
});

// 滚动触发卡片淡入
const cards = document.querySelectorAll('.card');
function checkCards() {
  const triggerBottom = window.innerHeight * 0.85;
  cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    if(cardTop < triggerBottom) card.classList.add('active');
    else card.classList.remove('active');
  });
}
window.addEventListener('scroll', checkCards);
checkCards();