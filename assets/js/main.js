/* ==========================================================================
   main.js – kleine Helfer für alle Seiten
   1. Hell/Dunkel-Schalter (speichert nur die Wahl "light" oder "dark")
   2. Mobiles Menü
   3. Aktuelles Jahr im Footer
   4. Bildvergrößerung in der Galerie (nur wenn echte Fotos eingebunden sind)
   Es werden keine Daten an andere Server gesendet.
   ========================================================================== */

(function () {
  "use strict";

  var root = document.documentElement;
  var STORAGE_KEY = "theme";

  /* 1. Hell/Dunkel ------------------------------------------------------- */

  function currentTheme() {
    var chosen = root.getAttribute("data-theme");
    if (chosen === "light" || chosen === "dark") return chosen;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function updateToggle(button) {
    var isDark = currentTheme() === "dark";
    button.setAttribute("aria-pressed", isDark ? "true" : "false");
  }

  var themeButton = document.querySelector(".theme-toggle");
  var themeMedia = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
  if (themeButton) {
    updateToggle(themeButton);
    if (themeMedia && typeof themeMedia.addEventListener === "function") {
      themeMedia.addEventListener("change", function () { updateToggle(themeButton); });
    }
    themeButton.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {
        /* Speichern nicht möglich (z. B. privater Modus) – Modus gilt dann nur für diese Seite */
      }
      updateToggle(themeButton);
    });
  }

  /* 2. Mobiles Menü ------------------------------------------------------ */

  var menuButton = document.querySelector(".menu-toggle");
  var nav = document.getElementById("main-nav");

  function closeMenu() {
    if (!menuButton || !nav) return;
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }

  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Außerhalb des Menüs oder auf einen Navigationslink klicken
    document.addEventListener("click", function (event) {
      if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest && event.target.closest("a")) closeMenu();
    });

    // Menü mit der Escape-Taste schließen
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeMenu();
        menuButton.focus();
      }
    });

    // Menü schließen, wenn das Fenster wieder breit wird
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1120) closeMenu();
    });
    // Erst nach erfolgreicher Einrichtung das Menü auf kleinen Geräten einklappen.
    root.classList.add("menu-ready");
  }

  /* 3. Aktuelles Jahr ---------------------------------------------------- */

  var yearElements = document.querySelectorAll("[data-year]");
  for (var i = 0; i < yearElements.length; i++) {
    yearElements[i].textContent = String(new Date().getFullYear());
  }

  /* 4. Bildvergrößerung -------------------------------------------------- */
  /* Funktioniert für Links mit der Klasse "gallery__link", die auf ein Bild zeigen. */

  var dialog = document.querySelector(".lightbox");
  var links = document.querySelectorAll(".gallery__link");

  if (dialog && links.length && typeof dialog.showModal === "function") {
    var dialogImg = dialog.querySelector("img");
    var dialogCaption = dialog.querySelector(".lightbox__caption");
    var closeButton = dialog.querySelector(".lightbox__close");

    Array.prototype.forEach.call(links, function (link) {
      link.addEventListener("click", function (event) {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        var thumb = link.querySelector("img");
        dialogImg.src = link.getAttribute("href");
        dialogImg.alt = thumb ? thumb.alt : "";
        dialogCaption.textContent = link.getAttribute("data-caption") || "";
        dialog.showModal();
      });
    });

    closeButton.addEventListener("click", function () { dialog.close(); });

    // Klick auf den dunklen Hintergrund schließt ebenfalls
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
  }
})();

(function(){
"use strict";
var en=document.documentElement.lang==="en",t=function(de,eng){return en?eng:de;};
var search=document.getElementById("site-search");
if(search){var items=Array.from(document.querySelectorAll(".search-results li")),count=document.getElementById("search-count");function filter(){var q=search.value.toLocaleLowerCase().trim(),n=0;items.forEach(function(item){item.hidden=!item.textContent.toLocaleLowerCase().includes(q);if(!item.hidden)n++;});count.textContent=n+" "+t("Treffer","results");}search.addEventListener("input",filter);filter();}
var quiz=document.getElementById("portfolio-quiz"),feedback=document.getElementById("quiz-feedback");
if(quiz){quiz.addEventListener("submit",function(e){e.preventDefault();var answer=new FormData(quiz).get("answer");feedback.textContent=answer==="html"?t("Richtig! HTML beschreibt die Struktur, CSS das Design und JavaScript das Verhalten.","Correct! HTML defines structure, CSS styling and JavaScript behavior."):t("Nicht ganz. Versuche es noch einmal.","Not quite. Try again.");});quiz.addEventListener("reset",function(){feedback.textContent="";});}
document.querySelectorAll("[data-print]").forEach(function(button){button.addEventListener("click",function(){document.body.classList.add("print-cv");window.print();});});
window.addEventListener("afterprint",function(){document.body.classList.remove("print-cv");});
document.querySelectorAll("[data-copy-url]").forEach(function(button){button.addEventListener("click",async function(){var s=document.getElementById("copy-status"),url=button.dataset.copyUrl;try{await navigator.clipboard.writeText(url);s.textContent=t("Link kopiert.","Link copied.");}catch(e){s.textContent=url;}});});
var filters=document.querySelectorAll("[data-track-filter]"),stops=document.querySelectorAll(".track__stop[data-category]");
filters.forEach(function(button){button.addEventListener("click",function(){var value=button.dataset.trackFilter;filters.forEach(function(b){b.setAttribute("aria-pressed",String(b===button));});stops.forEach(function(stop){stop.hidden=value!=="all"&&stop.dataset.category!==value;});});});
var filterBar=document.querySelector(".track-filter");if(filterBar)filterBar.hidden=false;
})();
