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


/* Optional local CC0 playlist. See assets/music/CREDITS.md. */
(function(){
"use strict";
var en=document.documentElement.lang==="en",t=function(de,eng){return en?eng:de;};
var tracks=[
 {title:"Evergreen (Open Road)",file:"evergreen-open-road.mp3",style:t("Entspannter Pop","Mellow pop")},
 {title:"Bedroom Window (Outlands)",file:"bedroom-window-outlands.mp3",style:"Lo-fi"},
 {title:"Quiet Room",file:"quiet-room.mp3",style:"Ambient"}
],index=0,request=0,playing=false,pending=false;
var root=document.currentScript?new URL("../../",document.currentScript.src):new URL("/jasonmikenadler/",location.origin);
var audio=new Audio();audio.preload="none";audio.volume=.22;
var panel=document.createElement("aside");panel.className="ambient-panel";panel.setAttribute("aria-label",t("Hintergrundmusik","Background music"));
var hint=document.createElement("span");hint.className="ambient-hint";hint.textContent=t("Dein Soundtrack beim Entdecken","Your soundtrack while exploring");
var track=document.createElement("span");track.className="music-track";track.setAttribute("aria-live","polite");
var buttons=document.createElement("div");buttons.className="music-controls";
var play=document.createElement("button");play.type="button";play.className="ambient-toggle";
var next=document.createElement("button");next.type="button";next.className="tool-btn music-next";next.textContent=t("⏭ Weiter","⏭ Next");next.title=t("Nächster Song","Next track");next.setAttribute("aria-label",next.title);
var status=document.createElement("span");status.className="music-status";status.setAttribute("role","status");
var credit=document.createElement("a");credit.href=new URL("assets/music/CREDITS.md",root).href;credit.className="music-credit";credit.textContent="AERIS MUSIC · CC0";
function render(){track.textContent=tracks[index].title+" · "+tracks[index].style+" ("+(index+1)+"/"+tracks.length+")";play.textContent=(playing||pending)?t("Musik ausschalten","Turn music off"):t("Hintergrundmusik einschalten","Turn background music on");play.setAttribute("aria-pressed",String(playing));}
function stop(){request++;playing=false;pending=false;audio.pause();render();}
async function start(reset){var token=++request;pending=true;status.textContent="";render();try{var src=new URL("assets/music/"+tracks[index].file,root).href;if(audio.src!==src)audio.src=src;else if(reset)audio.currentTime=0;await audio.play();if(token!==request)return;pending=false;playing=true;render();}catch(e){if(token!==request)return;pending=false;playing=false;status.textContent=t("Musik konnte nicht starten. Erneut versuchen.","Could not start music. Try again.");render();}}
function advance(){var resume=playing||pending;stop();index=(index+1)%tracks.length;audio.removeAttribute("src");audio.load();status.textContent="";render();if(resume)start(true);}
play.addEventListener("click",function(){if(playing||pending)stop();else start(false);});
next.addEventListener("click",advance);
audio.addEventListener("ended",function(){if(playing)advance();});
audio.addEventListener("error",function(){if(playing||pending){stop();status.textContent=t("Titel nicht verfügbar. Zum nächsten springen.","Track unavailable. Try the next track.");}});
document.addEventListener("visibilitychange",function(){if(document.hidden)stop();});
window.addEventListener("pagehide",stop);
buttons.append(play,next);panel.append(hint,track,buttons,status,credit);document.body.appendChild(panel);render();
})();

/* Consistent navigation on existing pages, even where markup predates the portfolio. */
(function(){
  var nav=document.querySelector(".main-nav ul");
  if(nav&&!nav.querySelector('a[href="portfolio.html"]')){var li=document.createElement("li"),a=document.createElement("a");a.href="portfolio.html";a.textContent="Portfolio";li.appendChild(a);nav.appendChild(li);}
})();

(function(){
 var form=document.getElementById("contact-draft");
 if(form){form.hidden=false;form.addEventListener("submit",function(e){e.preventDefault();var subject=document.getElementById("draft-subject").value,message=document.getElementById("draft-message").value;window.location.href="mailto:jasonmikenadler@gmail.com?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(message);});}
 var lang=document.documentElement.lang;
 if(lang==="de"&&navigator.language&&navigator.language.toLowerCase().startsWith("en")&&document.querySelector(".hero")){
   var banner=document.createElement("p");banner.className="wrap language-hint";banner.lang="en";banner.appendChild(document.createTextNode("Prefer English? "));
   var link=document.createElement("a");link.href="en/index.html";link.textContent="Open the English website";banner.appendChild(link);
   var main=document.querySelector("main");main.insertBefore(banner,main.firstChild);
 }
})();
