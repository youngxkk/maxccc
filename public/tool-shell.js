(function () {
  const i18n = window.invisilabI18n || {};
  const translations = i18n.shared || {};

  function normalizeLang(lang) {
    return (i18n.normalizeLang || ((value) => value || "en"))(lang);
  }

  function getInitialLang() {
    return normalizeLang((document.documentElement.dataset.localePage ? document.documentElement.lang : i18n.preference("lang")) || document.documentElement.lang || navigator.language);
  }

  function getInitialTheme() {
    return i18n.preference("theme") || "light";
  }

  let currentLang = getInitialLang();
  let currentTheme = getInitialTheme();

  function applyLanguage(lang) {
    currentLang = normalizeLang(lang);
    document.documentElement.lang = currentLang;
    i18n.preference("lang", currentLang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const message = translations[currentLang]?.[key];
      if (message) el.textContent = message;
    });

    window.dispatchEvent(new CustomEvent("tool:langchange", { detail: currentLang }));
  }

  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    if (currentTheme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
    }
    i18n.preference("theme", currentTheme);

    const sunIcon = document.getElementById("theme-icon-sun");
    const moonIcon = document.getElementById("theme-icon-moon");
    if (sunIcon && moonIcon) {
      if (currentTheme === "light") {
        moonIcon.style.display = "block";
        sunIcon.style.display = "none";
      } else {
        moonIcon.style.display = "none";
        sunIcon.style.display = "block";
      }
    }

    window.dispatchEvent(new CustomEvent("tool:themechange", { detail: currentTheme }));
  }

  function initNav() {
    const themeBtn = document.querySelector(".theme-toggle");
    document.querySelectorAll(".lang-dropdown button[data-lang]").forEach(button => {
      button.addEventListener("click", () => applyLanguage(button.dataset.lang));
    });

    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        applyTheme(currentTheme === "light" ? "dark" : "light");
      });
    }
  }

  // Use only complete sets of character indices so each character is equally likely.
  function generatePassword({ length, uppercase, numbers, symbols }) {
    if (!Number.isInteger(length) || length < 1 || length > 1024) {
      throw new RangeError("Invalid password length");
    }
    let pool = "abcdefghijklmnopqrstuvwxyz";
    if (uppercase) pool += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (numbers) pool += "0123456789";
    if (symbols) pool += "!@#$%^&*()_+-=[]{}|;:,.<>?";
    const limit = 256 - (256 % pool.length);
    const bytes = new Uint8Array(length + 16);
    let result = "";
    while (result.length < length) {
      crypto.getRandomValues(bytes);
      for (const byte of bytes) {
        if (byte >= limit) continue;
        result += pool[byte % pool.length];
        if (result.length === length) break;
      }
    }
    return result;
  }

  window.ToolShell = {
    generatePassword,
    reverseText(text) {
      // Keep emoji sequences and combining accents together when reversing.
      if (!Intl.Segmenter) return Array.from(text).reverse().join("");
      const segments = new Intl.Segmenter(currentLang, { granularity: "grapheme" });
      return Array.from(segments.segment(text), item => item.segment).reverse().join("");
    },
    getLang() {
      return currentLang;
    },
    getTheme() {
      return currentTheme;
    },
    setLang(lang) {
      applyLanguage(lang);
    },
    setTheme(theme) {
      applyTheme(theme);
    },
    subscribeLang(callback) {
      const handler = (event) => callback(event.detail);
      window.addEventListener("tool:langchange", handler);
      return () => window.removeEventListener("tool:langchange", handler);
    },
    subscribeTheme(callback) {
      const handler = (event) => callback(event.detail);
      window.addEventListener("tool:themechange", handler);
      return () => window.removeEventListener("tool:themechange", handler);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initNav();
      applyLanguage(currentLang);
      applyTheme(currentTheme);
    });
  } else {
    initNav();
    applyLanguage(currentLang);
    applyTheme(currentTheme);
  }
})();
