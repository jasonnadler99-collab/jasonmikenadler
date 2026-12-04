# Persönliche Website von Jason Mike Nadler

Eine statische Website aus reinem HTML, CSS und etwas JavaScript – ohne Framework, ohne Datenbank, ohne Build-Schritt. Sie läuft kostenlos auf GitHub Pages.

---

## 1. Was ist wo?

```
/
├── index.html              Startseite (Deutsch)
├── ueber-mich.html         Über mich
├── werdegang.html          Werdegang (Zeitleiste)
├── sozialpaedagogik.html   Sozialpädagogik
├── projekte.html           Projekte
├── interessen.html         Interessen + Galerie
├── kontakt.html            Kontakt
├── impressum.html          Impressum (VORLAGE – ergänzen!)
├── datenschutz.html        Datenschutz (VORLAGE – ergänzen!)
├── en/                     Dieselben Seiten auf Englisch
│   ├── index.html, about.html, journey.html, social-pedagogy.html,
│   └── projects.html, interests.html, contact.html, legal-notice.html, privacy.html
├── assets/
│   ├── css/style.css       Das gesamte Design (Farben ganz oben)
│   ├── js/main.js          Hell/Dunkel, Handy-Menü, Jahreszahl, Bildvergrößerung
│   ├── images/             Fotos und Vorschaubild (og-vorschau.png)
│   ├── icons/favicon.svg   Symbol im Browser-Tab
│   └── docs/               Hier kommt später dein Lebenslauf-PDF hin
└── README.md               Diese Anleitung
```

Jede deutsche Seite hat eine englische Partnerseite. Der Knopf **EN / DE** oben rechts führt immer zur passenden Seite in der anderen Sprache.

**Wichtig:** Wenn du einen Text änderst, ändere ihn in **beiden** Sprachen, damit die Versionen übereinstimmen.

---

## 2. Website auf dem eigenen Computer ansehen

**Einfachste Möglichkeit:** Doppelklick auf `index.html`. Die Seite öffnet sich im Browser.

**Mit einem kleinen lokalen Server** (verhält sich genauer wie im Internet):

1. Terminal bzw. Eingabeaufforderung im Website-Ordner öffnen.
2. Eingeben: `python3 -m http.server 8000` (unter Windows evtl. `python -m http.server 8000`)
3. Im Browser öffnen: `http://localhost:8000`
4. Beenden mit `Strg + C`.

Tipp: Mit Visual Studio Code und der Erweiterung „Live Server“ geht es per Rechtsklick → „Open with Live Server“.

---

## 3. Texte ändern

1. Die gewünschte `.html`-Datei mit einem Texteditor öffnen (z. B. Visual Studio Code – kostenlos).
2. Den Text zwischen den Tags ändern, z. B. `<p>Hier steht der Text.</p>`.
3. Nur den Text ändern, nicht die spitzen Klammern `< >`.
4. Speichern und im Browser neu laden.

**Kopfbereich und Footer** stehen in jeder Seite einzeln. Wenn du dort etwas änderst (z. B. einen Menüpunkt), musst du das in allen 18 HTML-Dateien tun. In VS Code hilft „Suchen und Ersetzen in Dateien“ (`Strg + Umschalt + H`).

**Farben ändern:** In `assets/css/style.css` ganz oben im Abschnitt `:root` stehen alle Farben. `--c-accent` ist das Blau. Die Werte für den dunklen Modus stehen direkt darunter (zweimal – bitte beide anpassen).

---

## 4. Eigene Fotos einfügen

Bitte nur Fotos, die du selbst gemacht hast. Auf den Fotos sollten keine anderen Personen erkennbar sein – besonders keine Kinder aus Einrichtungen –, außer sie (bzw. die Eltern) haben ausdrücklich zugestimmt.

Fotos vorher verkleinern (ca. 1200–1600 Pixel Breite reichen) und als `.jpg` speichern. Dateinamen ohne Leerzeichen und Umlaute, z. B. `galerie-werkbank.jpg`.

### Porträtfoto (Startseite und „Über mich“)

1. Foto als `assets/images/portrait.jpg` speichern (Hochformat, etwa 4:5).
2. In `index.html` und `ueber-mich.html` nach `BILD-PLATZHALTER` suchen.
3. Den ganzen Block `<div class="photo-placeholder" …> … </div>` ersetzen durch:
   ```html
   <img class="photo" src="assets/images/portrait.jpg" alt="Porträt von Jason Mike Nadler" width="800" height="1000">
   ```
4. Auf den englischen Seiten (`en/index.html`, `en/about.html`) genauso – dort aber mit `../` vor dem Pfad:
   ```html
   <img class="photo" src="../assets/images/portrait.jpg" alt="Portrait of Jason Mike Nadler" width="800" height="1000">
   ```

### Galerie (Seite „Interessen“)

In `interessen.html` nach `GALERIE` suchen. Dort steht ein fertiges Beispiel im Kommentar. Einen Platzhalter `<figure>…</figure>` durch das Beispiel ersetzen und Dateiname, Bildbeschreibung (`alt`) und Bildunterschrift anpassen. Die Bildvergrößerung beim Anklicken funktioniert dann automatisch. In `en/interests.html` dasselbe mit `../` vor dem Pfad.

Du brauchst nicht genau drei Fotos – überzählige Platzhalter einfach löschen.

---

## 5. Lebenslauf als PDF ergänzen

Deine aktuelle Lebenslauf-Datei enthält **Anschrift, Telefonnummer und Geburtsdatum**. Diese Angaben gehören nicht öffentlich ins Internet. Erstelle deshalb zuerst eine **öffentliche Version ohne diese Daten**.

1. Die öffentliche Version als `assets/docs/lebenslauf.pdf` speichern.
2. In `ueber-mich.html` und `werdegang.html` nach `LEBENSLAUF-PLATZHALTER` suchen.
3. Den Block `<div class="note">…</div>` direkt darunter ersetzen durch:
   ```html
   <p><a class="btn btn--ghost" href="assets/docs/lebenslauf.pdf">Lebenslauf ansehen (PDF)</a></p>
   ```
4. In `en/about.html` und `en/journey.html` nach `CV PLACEHOLDER` suchen und ersetzen durch:
   ```html
   <p><a class="btn btn--ghost" href="../assets/docs/lebenslauf.pdf">View CV (PDF)</a></p>
   ```
5. Die Datei `assets/docs/HIER-LEBENSLAUF-ABLEGEN.txt` kannst du danach löschen.

Die Beurteilung und der ausführliche Bericht gehören **nicht** auf die Website und nicht in diesen Ordner.

---

## 6. Weiteres Projekt hinzufügen

1. `projekte.html` öffnen.
2. Den kompletten Block `<article class="project"> … </article>` (Prüfstand) kopieren.
3. Unter dem Kommentar `WEITERE PROJEKTE` einfügen.
4. Anpassen: Überschrift, Beschreibung, Themen (`<li>`-Einträge) und den Link (`href="…"`).
5. Die rechte Vorschau (`<div class="quiz-preview">…</div>`) passt nur zu einem Quiz. Für andere Projekte kannst du sie löschen – oder ein Bild verwenden:
   ```html
   <img src="assets/images/projekt-name.jpg" alt="Kurze Beschreibung" style="width:100%;height:100%;object-fit:cover">
   ```
6. Wenn das Projekt fertig ist, den passenden Kasten unter „Hier kommt noch mehr“ löschen.
7. Dasselbe in `en/projects.html` auf Englisch.

---

## 7. Auf GitHub Pages veröffentlichen

1. Bei [github.com](https://github.com) anmelden.
2. Oben rechts **+ → New repository**. Name z. B. `website`. Auf **Public** stellen, **Create repository** klicken.
3. Auf der neuen Seite **uploading an existing file** anklicken.
4. Den **Inhalt** des Website-Ordners (nicht den Ordner selbst) ins Fenster ziehen – also `index.html`, `en`, `assets` usw. Dann **Commit changes**.
5. Im Repository: **Settings → Pages**.
6. Unter „Build and deployment“: Source **Deploy from a branch**, Branch **main**, Ordner **/(root)**, **Save**.
7. Nach ein bis zwei Minuten erscheint oben die Adresse, z. B. `https://DEIN-NAME.github.io/website/`.

Alle Links sind relativ, deshalb funktioniert die Seite auch in so einem Unterordner.

**Danach einmalig:** In allen HTML-Dateien steht im Kopf `<meta property="og:image" content="…">`. Ersetze den Wert durch die vollständige Adresse, z. B.
`https://DEIN-NAME.github.io/website/assets/images/og-vorschau.png`. Erst dann zeigen WhatsApp, Instagram & Co. beim Teilen das Vorschaubild. Solche Vorschauen werden oft zwischengespeichert und aktualisieren sich erst nach einiger Zeit.

---

## 8. Website später aktualisieren

1. Dateien auf deinem Computer ändern und lokal prüfen.
2. Im Repository auf GitHub: **Add file → Upload files**, die geänderten Dateien hineinziehen (Ordnerstruktur beibehalten) und **Commit changes**.
3. Nach ein bis zwei Minuten ist die neue Version online. Falls nicht: Browser mit `Strg + F5` (Mac: `Cmd + Umschalt + R`) neu laden.

Einzelne Dateien kannst du auch direkt auf GitHub bearbeiten: Datei anklicken → Stift-Symbol → ändern → **Commit changes**.

---

## 9. Impressum und Datenschutz – bitte vor der Veröffentlichung prüfen

`impressum.html` und `datenschutz.html` (und die englischen Versionen) sind **Vorlagen** und **nicht rechtlich geprüft**. Alle blau hinterlegten `[…]`-Stellen sind Platzhalter.

- **Impressum:** Ob für eine private Website eine Impressumspflicht besteht und welche Anschrift dort stehen muss, solltest du klären. Eine private Wohnadresse ist dann öffentlich sichtbar. Es gibt Alternativen (z. B. eine andere ladungsfähige Anschrift oder Impressums-Dienste); welche zulässig ist, bitte vorher prüfen lassen.
- **Datenschutz:** Die Vorlage beschreibt genau das, was die Website tatsächlich tut: Hosting bei GitHub, keine Cookies, kein Tracking, keine externen Schriften oder Skripte, und nur eine lokale Speicherung der Hell/Dunkel-Wahl im Browser (Schlüssel `theme`). Wenn du später etwas Externes einbaust (YouTube-Video, Google-Karte, Schriftart von Google, Statistik-Tool), muss die Datenschutzseite angepasst werden.

---

## 10. Was die Website technisch macht

- **Hell/Dunkel:** folgt zuerst der Einstellung des Geräts. Ein Klick auf das Mond-/Sonnen-Symbol schaltet um und merkt sich die Wahl.
- **Handy-Menü:** unter 1000 Pixel Breite erscheint ein Menü-Knopf. Escape schließt das Menü.
- **Animationen:** nur zwei ruhige Effekte (Einblenden auf der Startseite, „Gleis verlegen“ auf der Werdegang-Seite). Wer im System „Bewegung reduzieren“ eingestellt hat, sieht keine Animationen.
- **Jahreszahl im Footer:** wird automatisch aktualisiert.
- **Kein Kontaktformular:** Der E-Mail-Link öffnet das E-Mail-Programm der Besucher.


## Aktueller Stand (04.12.2026)

Das Portfolio bündelt Lebenslauf, Kompetenzen, Fortbildungen und Referenz. Die Quiz-Demo steht unter Projekte, die Visitenkarte unter Kontakt. Der öffentliche Lebenslauf befindet sich in assets/docs/lebenslauf.pdf; Originalnachweise werden nicht hochgeladen. Die Navigation lädt Inhalte innerhalb desselben Dokuments, damit der Musikplayer erhalten bleibt. Die rechtlichen Angaben sind weiterhin fachlich zu prüfen. Die kanonische Domain ist https://jasonmikenadler.com/.


## Wartungsverwaltung

Auf derselben Website `https://jasonmikenadler.com/#verwaltung` öffnen. Einen kurzlebigen Fine-grained Personal Access Token für ausschließlich dieses Repository mit Contents: Read and write verwenden. Nie im Repository oder im Chat speichern. Mit GitHub verbinden, Betriebsmodus, Zeitfenster und Meldung auswählen und speichern. Der Token wird nach erfolgreichem Speichern oder Schließen des Formulars gelöscht. GitHub prüft die Schreibberechtigung und veröffentlicht Änderungen an maintenance.json über Pages. Bei automatischem Ende entscheidet die Zeitprüfung im Browser; das Konfigurationsfeld enabled muss nicht automatisch zurückgeschrieben werden. Die veröffentlichte Konfiguration wird beim Aufruf und regelmäßig bei sichtbarer Seite abgerufen. Dies ist eine clientseitige Wartungsanzeige, kein Schutz der öffentlich verfügbaren Dateien, kein HTTP-503-Modus. Bei erstmalig fehlgeschlagenem Abruf bleibt die Website verfügbar. Bei bereits geladener gültiger Konfiguration bleibt diese bis zum nächsten erfolgreichen Abruf wirksam. Die Verwaltung ist sichtbar, wenn der URL-Hash #verwaltung verwendet wird, auch während einer Wartung.


## Erweiterte Website-Verwaltung

Über `/#verwaltung` mit einem Fine-grained Token des Repository-Eigentümerkontos anmelden. Die Verwaltung bietet Wartungszeitplanung, Neuigkeiten (news.json), ausgewählte Seitentexte in beiden Sprachen und das Ersetzen der drei öffentlichen Fotos bzw. des öffentlichen Lebenslaufs. Fotos werden im Browser als WebP neu kodiert. PDF-Dateien müssen vorab manuell bereinigt sein; alte Git-Versionen können öffentlich bleiben. Der Token bleibt nur im Arbeitsspeicher der geöffneten Verwaltung und wird beim Schließen/Abmelden verworfen. GitHub entscheidet über Schreibrechte. Das Formular selbst ist öffentlich erreichbar, nicht die Berechtigung. Änderungen an Sprachversionen erfolgen separat. Bewerbungsprofil und Portfolio enthalten teilweise dieselben Angaben und sollten bei späteren Änderungen gemeinsam gepflegt werden. GitHub Pages veröffentlicht Änderungen nach jedem Commit; keine echte serverseitige Zugriffssperre.


## Optionale Website-Extras

Der regelbasierte Website-Assistent ist über die Fußzeile erreichbar. Er beantwortet ausschließlich vordefinierte öffentliche Themen; bei späteren Änderungen der beruflichen Angaben bitte auch `assets/js/extras.js` aktualisieren. Fünf schnelle Klicks auf den Namen (Startseite oder Fußzeile) öffnen ein Easter Egg mit Terminal. Am Desktop öffnet Alt+Umschalt+T direkt das Terminal. Befehle: help, about, projects, career, music, season (snow als Alias), secret, clear, exit. Saison-Effekte wechseln automatisch in Berliner Zeit: Winter (Dezember bis Februar), Frühling (März bis Mai), Sommer (Juni bis August), Herbst (September bis November). Vorrang haben Neujahr, Valentinstag, Karfreitag bis Ostermontag (jährlich berechnet), der 2. September, Halloween, Weihnachten (24.–26. Dezember) und Countdown (27.–31. Dezember). Drei Ostereier sind in der Seite versteckt; Halloween hat eine besondere geheime Terminalnachricht. Effekte sind über die Fußzeile abschaltbar, Animationen werden bei reduzierter Bewegung unterdrückt. Die Auswahl wird lokal im Browser unter site-season-effects gespeichert, auch über Neuladen hinweg. Während Wartung keine saisonale Gestaltung oder Effekte. Keine externe KI, nur lokale Speicherung der Saison-Design-Auswahl und kein Zugang zu Verwaltungsfunktionen durch die Extras.

### Saison-Design Version B

Vom 1.–23. Dezember Adventsgestaltung mit statischer Lichterkette, Tannenzweig, warmen Farben und Schnee; 24.–26. Dezember festlicher Weihnachtsmodus; 27.–31. Dezember dunkelblauer Silvesterlook mit Sternen und Countdown; 1. Januar Neujahrsgruß mit Jahreszahl und sanftem Feuerwerk. Weitere Jahreszeiten und Anlässe haben eigene helle/dunkle Paletten. Dialoge, Lightbox und Verwaltung erhalten gemeinsame CSS-Stile; die Authentifizierung und Wartungslogik bleiben unberührt. Keine externen Ressourcen.

Alle zwölf Kalenderzustände besitzen nun zusätzlich eigene Header-Motive und saisonale Grüße: Schneekristalle, Herzen, Blüten, Ostereier, Sonne, Ballons, Blätter, Kürbisse, Lichter oder Sterne. Die statischen Motive respektieren die dauerhafte Abschaltung; die Animationen bleiben bei reduzierter Bewegung aus.


## Admin Control Center

Nach der bisherigen Admin-Anmeldung stehen Dashboard, Saison-/Event-Control und Effektregler, datierte eigene Events, Funktionsschalter, Ankündigungen, lokale Vorschau/Experimente, Admin-Konsole, Lounge mit Klickspiel sowie Systemdiagnose zur Verfügung. Einstellungen aus site-settings.json werden im Browser validiert. Entwürfe bleiben im Arbeitsspeicher; erst ausdrückliches Veröffentlichen schreibt über die bestehende GitHub-API mit SHA-Konfliktschutz. Vorschau verwendet ein isoliertes iframe ohne Skripte und zeigt eine echte Unterseite, keine vollständige Browseremulation. Die Diagnose prüft 24 HTML-Seiten, IDs, öffentliche Ressourcen und ausgewählte JSON-Dateien, nicht externe Links oder visuelle Darstellung. Keine Besucherstatistik. Das öffentliche Repository enthält zwangsläufig den UI-Code und die veröffentlichten Einstellungen; Zugangsschlüssel und Schreibrecht bleiben ausschließlich in der bisherigen Anmeldung. Eigene Events sind datumsgebunden, nicht jährlich wiederkehrend. Globale Funktionsschalter sind clientseitig, keine Zugriffssperre. Bei fehlgeschlagenem Abruf gelten zuletzt gültige Einstellungen bzw. Standardwerte. Vorschau und Spiel werden bei Abmeldung verworfen.


## LoFi und Design-Editor

Der Player bietet zehn neu erzeugte instrumentale LoFi-Stücke (20 Takte, ca. 56–72 Sekunden je Titel). Die WAV-Daten entstehen erst beim Abspielen lokal im Browser, ohne externe Aufnahmen oder Samples; keine Drittanbieter-Verbindung. Quellen-/CC0-Hinweis in assets/music/CREDITS.md. Der nächste Titel folgt automatisch, vorherige und nächste Titel bleiben wählbar. Der neue Speicher-Schlüssel verhindert die Übernahme alter Playlist-Positionen.

Im angemeldeten Control Center unter Design-Editor können bis zu 40 eigene Vorlagen mit je acht Farben, Basis-Motiv, unabhängigem Animationstyp, optionalem Header und Gruß erstellt werden. Die 12 bestehenden Kalender-Vorlagen bleiben unverändert. Eigene Vorlagen lassen sich lokal testen, im Entwurf speichern, manuell aktivieren, automatisch bei der Basissaison anwenden oder im Event-Manager zuordnen. Bei mehreren automatischen Vorlagen derselben Saison gewinnt die zuletzt gespeicherte; individuelle Events haben Vorrang. Beim Löschen entfallen Verweise auf die Vorlage, nicht die Events. Änderungen werden erst durch ausdrückliche Veröffentlichung in site-settings.json gespeichert. Text und Links werden bei zu geringem Kontrast angepasst. Keine Änderung der Authentifizierung.

Der Adventskranz im Header zündet am jeweiligen Adventssonntag nach Berliner Ortsdatum eine weitere Kerze an; der Adventsmodus beginnt automatisch auch im November. Weihnachten zeigt vier brennende Kerzen. Der Kranz bleibt statisch, respektiert die vorhandene Saison-Abschaltung und erscheint auch in der Design-Vorschau. Die Lichterketten-Einstellung steuert weiterhin nur die Lichterkette.
