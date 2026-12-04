/* Page-specific features are reinitialized after a same-document navigation. */
var portfolioPageController;
var portfolioRoot = new URL("../../", document.currentScript.src);
function initPortfolioPage(){
  if(portfolioPageController)portfolioPageController.abort();
  portfolioPageController=new AbortController();
  var signal=portfolioPageController.signal;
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
      themeMedia.addEventListener("change", function () { updateToggle(themeButton); }, {signal: signal});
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
    }, {signal: signal});
    nav.addEventListener("click", function (event) {
      if (event.target.closest && event.target.closest("a")) closeMenu();
    });

    // Menü mit der Escape-Taste schließen
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeMenu();
        menuButton.focus();
      }
    }, {signal: signal});

    // Menü schließen, wenn das Fenster wieder breit wird
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1230) closeMenu();
    }, {signal: signal});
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
window.addEventListener("afterprint",function(){document.body.classList.remove("print-cv");},{signal:signal});
document.querySelectorAll("[data-copy-url]").forEach(function(button){button.addEventListener("click",async function(){var s=document.getElementById("copy-status"),url=button.dataset.copyUrl;try{await navigator.clipboard.writeText(url);s.textContent=t("Link kopiert.","Link copied.");}catch(e){s.textContent=url;}});});
var filters=document.querySelectorAll("[data-track-filter]"),stops=document.querySelectorAll(".track__stop[data-category]");
filters.forEach(function(button){button.addEventListener("click",function(){var value=button.dataset.trackFilter;filters.forEach(function(b){b.setAttribute("aria-pressed",String(b===button));});stops.forEach(function(stop){stop.hidden=value!=="all"&&stop.dataset.category!==value;});});});
var filterBar=document.querySelector(".track-filter");if(filterBar)filterBar.hidden=false;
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

}
initPortfolioPage();
/* Optional music player. Original procedural LoFi instrumentals. */
(function(){
  "use strict";
  var en=document.documentElement.lang==="en",t=function(de,eng){return en?eng:de;};
  var tracks=window.SiteLoFi?SiteLoFi.tracks:[];if(!tracks.length)return;
  var root=portfolioRoot;
  var index=0,active=false,audio=null,audioURL=null,request=0;
  var stateKey="portfolio-lofi-session-v1";
  var saved=null;try{saved=JSON.parse(sessionStorage.getItem(stateKey)||"null");}catch(e){}
  if(saved&&Number.isInteger(saved.index)&&saved.index>=0&&saved.index<tracks.length)index=saved.index;
  function saveState(){try{sessionStorage.setItem(stateKey,JSON.stringify({index:index,active:active,time:audio&&Number.isFinite(audio.currentTime)?audio.currentTime:0}));}catch(e){}}
  var panel=document.createElement("aside");panel.className="ambient-panel music-player";panel.setAttribute("aria-label",t("Optionale Hintergrundmusik","Optional background music"));
  function el(tag,cls,content){var node=document.createElement(tag);node.className=cls||"";node.textContent=content||"";return node;}
  var heading=el("strong","music-heading",t("LoFi-Musik","LoFi music"));
  var title=el("span","music-title");
  var status=el("span","ambient-hint");status.setAttribute("role","status");
  var controls=el("div","music-controls");
  var prev=el("button","tool-btn music-skip","‹"),next=el("button","tool-btn music-skip","›"),play=el("button","ambient-toggle");
  [prev,next,play].forEach(function(b){b.type="button";});
  prev.setAttribute("aria-label",t("Vorheriger Titel","Previous track"));next.setAttribute("aria-label",t("Nächster Titel","Next track"));
  prev.title=prev.getAttribute("aria-label");next.title=next.getAttribute("aria-label");
  controls.append(prev,play,next);
  var credits=el("div","music-credits");
  var artist=el("a","","Original LoFi"),license=el("a","","CC0 1.0");
  artist.target=license.target="_blank";artist.rel=license.rel="noopener noreferrer";license.href="https://creativecommons.org/publicdomain/zero/1.0/";
  credits.append(artist,document.createTextNode(" · "),license);
  panel.append(heading,title,controls,status,credits);document.body.appendChild(panel);
  function render(){
    var track=tracks[index];title.textContent=track.title+" · "+(index+1)+"/"+tracks.length;
    artist.href=new URL("assets/music/CREDITS.md",root).href;
    play.textContent=active?t("Musik aus","Music off"):t("Musik einschalten","Play music");
    play.setAttribute("aria-pressed",String(active));play.setAttribute("aria-label",active?t("Hintergrundmusik ausschalten","Turn background music off"):t("Hintergrundmusik einschalten","Turn background music on"));
    status.textContent="";
  }
  function stop(preserve){
    request++;active=false;
    if(audio){var old=audio;audio=null;old.pause();old.removeAttribute("src");old.load();}if(audioURL){URL.revokeObjectURL(audioURL);audioURL=null;}
    render();if(!preserve)saveState();
  }
  function start(position){
    if(document.documentElement.dataset.maintenance==="on"||window.SiteSettings&&!SiteSettings.get().features.music)return;
    stop(true);var token=++request;var track=tracks[index];active=true;render();status.textContent=t("Titel wird geladen …","Loading track …");
    var player=new Audio();audio=player;player.preload="none";player.volume=.25;
    try{audioURL=URL.createObjectURL(new Blob([SiteLoFi.render(index)],{type:"audio/wav"}));player.src=audioURL;}catch(e){stop();status.textContent=t("Titel konnte nicht erzeugt werden.","Track could not be generated.");return;}
    if(Number.isFinite(position)&&position>0)player.addEventListener("loadedmetadata",function(){if(token===request)try{player.currentTime=Math.min(position,Math.max(0,player.duration-.1));}catch(e){}},{once:true});
    player.addEventListener("timeupdate",function(){if(token===request)saveState();});
    function fail(){if(token!==request)return;stop();status.textContent=t("Titel konnte nicht geladen werden. Erneut versuchen oder weiterspringen.","Track unavailable. Try again or skip.");}
    player.addEventListener("playing",function(){if(token===request){render();saveState();}});
    player.addEventListener("error",fail);
    player.addEventListener("ended",function(){if(token===request){index=(index+1)%tracks.length;start();}});
    try{var promise=player.play();if(promise&&promise.catch)promise.catch(fail);}catch(e){fail();}
  }
  function skip(delta){var wasActive=active;index=(index+delta+tracks.length)%tracks.length;if(wasActive)start();else{render();saveState();}}
  play.addEventListener("click",function(){if(active)stop();else start();});
  next.addEventListener("click",function(){skip(1);});prev.addEventListener("click",function(){skip(-1);});
  document.addEventListener("portfolio:pagechange",function(){
    en=document.documentElement.lang==="en";
    panel.setAttribute("aria-label",t("Optionale Hintergrundmusik","Optional background music"));
    heading.textContent=t("LoFi-Musik","LoFi music");
    prev.setAttribute("aria-label",t("Vorheriger Titel","Previous track"));next.setAttribute("aria-label",t("Nächster Titel","Next track"));
    prev.title=prev.getAttribute("aria-label");next.title=next.getAttribute("aria-label");
    render();
  });
  window.addEventListener("pagehide",function(){saveState();});
  render();
  document.addEventListener("maintenance:active",function(){if(active)stop();});
  function syncMusic(){if(window.SiteSettings&&!SiteSettings.get().features.music&&active)stop();}
  document.addEventListener("site:settings",syncMusic);
  if(saved&&saved.active){var restoreMusic=function(){Promise.all([window.websiteMaintenanceReady,window.SiteSettings&&SiteSettings.ready]).then(function(){if(document.documentElement.dataset.maintenance!=="on")start(saved.time);});};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",restoreMusic,{once:true});else restoreMusic();}
})();



/* Keep the visible address at the home URL while retaining real page links.
   History state records the selected document, not a session-wide preference. */
(function(){
  "use strict";
  if(!window.fetch||!window.DOMParser||!window.AbortController||!history.pushState)return;
  var root=portfolioRoot;
  var pages=new Set(["","index.html","ueber-mich.html","werdegang.html","sozialpaedagogik.html","projekte.html","interessen.html","kontakt.html","portfolio.html","neuigkeiten.html","bewerbung.html","impressum.html","datenschutz.html","en/","en/index.html","en/about.html","en/journey.html","en/social-pedagogy.html","en/projects.html","en/interests.html","en/contact.html","en/portfolio.html","en/news.html","en/application.html","en/legal-notice.html","en/privacy.html"]);
  var pending=null,current=new URL(location.href),stateKey="portfolioPage";
  function supported(url){return url.origin===root.origin&&url.pathname.startsWith(root.pathname)&&pages.has(url.pathname.slice(root.pathname.length));}
  function samePage(a,b){function path(u){return u.pathname.replace(/\/index\.html$/,"/");}return path(a)===path(b);}
  function stored(state){try{var u=new URL(state&&state[stateKey],root);return state&&typeof state[stateKey]==="string"&&supported(u)?u:null;}catch(e){return null;}}
  function visibleURL(){return root.href+(location.hash==="#verwaltung"?"#verwaltung":"");}
  function store(url,push){var state=Object.assign({},history.state||{});state[stateKey]=url.href;history[push?"pushState":"replaceState"](state,"",visibleURL());}
  function rebase(container,url){
    container.querySelectorAll("[href],[src],[poster],[action]").forEach(function(n){
      ["href","src","poster","action"].forEach(function(attr){
        var v=n.getAttribute(attr);if(!v||v.charAt(0)==="#"||/^[a-z][a-z0-9+.-]*:/i.test(v))return;
        try{n.setAttribute(attr,new URL(v,url).href);}catch(e){}
      });
    });
  }
  function scrollToHash(url){
    if(url.hash&&url.hash!=="#verwaltung"){try{var id=decodeURIComponent(url.hash.slice(1)),target=document.getElementById(id);if(target){if(target.closest("details"))target.closest("details").open=true;target.scrollIntoView();return;}}catch(e){}}
    window.scrollTo(0,0);
  }
  function cancel(){if(pending){pending.abort();pending=null;var m=document.querySelector("main");if(m)m.removeAttribute("aria-busy");}}
  async function navigate(url,push){
    cancel();
    var controller=new AbortController();pending=controller;
    var oldMain=document.querySelector("main");if(oldMain)oldMain.setAttribute("aria-busy","true");
    try{
      var response=await fetch(url.href,{signal:controller.signal,credentials:"same-origin",cache:"no-cache"});
      if(!response.ok)throw Error("Page not available");
      var doc=new DOMParser().parseFromString(await response.text(),"text/html");
      if(controller.signal.aborted)return;
      var selectors=[".skip-link",".site-header","main",".site-footer"];
      var pairs=selectors.map(function(selector){return [document.querySelector(selector),doc.querySelector(selector)];});
      if(pairs.some(function(pair){return !pair[0]||!pair[1];}))throw Error("Missing page layout");
      rebase(doc,url);
      var metaSelectors=['meta[name="description"]','meta[property="og:title"]','meta[property="og:description"]','meta[property="og:locale"]','meta[property="og:image"]','meta[property="og:url"]','link[rel="canonical"]','link[rel="alternate"][hreflang="de"]','link[rel="alternate"][hreflang="en"]','link[rel="manifest"]'];
      store(url,push);
      current=new URL(url.href);document.documentElement.lang=doc.documentElement.lang;
      document.title=doc.title;
      metaSelectors.forEach(function(selector){
        var old=document.head.querySelector(selector),fresh=doc.head.querySelector(selector);
        if(fresh){var copy=document.importNode(fresh,true);if(old)old.replaceWith(copy);else document.head.appendChild(copy);}
        else if(old)old.remove();
      });
      pairs.forEach(function(pair){pair[0].replaceWith(document.importNode(pair[1],true));});
      document.body.classList.remove("print-cv");
      initPortfolioPage();
      rebase(document.body,current);
      document.dispatchEvent(new Event("portfolio:pagechange"));
      var main=document.querySelector("main");main.tabIndex=-1;try{main.focus({preventScroll:true});}catch(e){main.focus();}
      scrollToHash(url);
    }catch(error){
      if(controller.signal.aborted)return;
      if(oldMain)oldMain.removeAttribute("aria-busy");
      /* Fall back to the real address if fetching or history fails. */
      location.assign(url.href);
    }finally{if(pending===controller){pending=null;if(oldMain)oldMain.removeAttribute("aria-busy");}}
  }
  if(!supported(current))return;
  var restore=stored(history.state),initial=new URL(current.href);
  rebase(document,initial);
  /* Direct links still work, including links opened in a new tab.
     Reloading a history entry restores its selected page. */
  if(samePage(initial,root)&&restore&&!samePage(restore,initial)){
    navigate(restore,false);
  }else{
    if(restore&&samePage(restore,initial)&&!initial.hash)current=restore;
    if(current.hash==="#verwaltung"){current.hash="";} 
    store(current,false);
    if(current.hash)scrollToHash(current);
  }
  document.addEventListener("click",function(event){
    if(event.defaultPrevented||(event.button!==undefined&&event.button!==0)||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    var target=event.target.nodeType===1?event.target:event.target.parentElement;
    var link=target&&target.closest("a[href]");
    if(!link||link.hasAttribute("download")||(link.target&&link.target!=="_self"))return;
    var raw=link.getAttribute("href");if(raw==="#verwaltung")return;
    var url;try{url=new URL(raw,current);}catch(e){return;}
    if(!supported(url)||url.hash==="#verwaltung")return;
    event.preventDefault();
    if(samePage(url,current)){
      cancel();store(url,url.hash!==current.hash);current=url;scrollToHash(url);return;
    }
    navigate(url,true);
  },true);
  window.addEventListener("popstate",function(event){
    var url=stored(event.state);
    if(!url){if(location.hash==="#verwaltung"){store(current,false);return;}url=new URL(location.href);}
    if(!supported(url))return;
    if(samePage(url,current)){cancel();current=url;if(location.hash!=="#verwaltung")scrollToHash(url);return;}
    navigate(url,false);
  });
})();
