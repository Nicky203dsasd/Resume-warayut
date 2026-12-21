const buttons = document.querySelectorAll(".lang-btn");
function changeLanguage(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-th][data-en]").forEach(el => {
    el.textContent = el.dataset[lang];
  });
  buttons.forEach(btn => {
    const selected = btn.dataset.lang === lang;
    btn.classList.toggle("active", selected);
    btn.setAttribute("aria-pressed", String(selected));
  });
  try { localStorage.setItem("resume-language", lang); } catch (e) {}
}
buttons.forEach(btn => btn.addEventListener("click", () => changeLanguage(btn.dataset.lang)));
let initial = "th";
try { initial = localStorage.getItem("resume-language") === "en" ? "en" : "th"; } catch (e) {}
changeLanguage(initial);
document.getElementById("year").textContent = new Date().getFullYear();
