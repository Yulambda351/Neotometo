function setLanguage(lang, i18nData, titles) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (i18nData[lang] && i18nData[lang][key]) {
      el.textContent = i18nData[lang][key];
    }
  });
  if (titles && titles[lang]) {
    document.title = titles[lang];
  }
  document.documentElement.lang =
    lang === "ja" ? "ja" : lang === "en" ? "en" : "zh-CN";
  localStorage.setItem("lang", lang);
}

function initI18n(i18nData, titles) {
  const savedLang = localStorage.getItem("lang") || "zh";
  setLanguage(savedLang, i18nData, titles);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      const lang = this.getAttribute("data-lang");
      setLanguage(lang, i18nData, titles);
    });
  });
}
