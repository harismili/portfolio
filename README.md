# Portfolio | Haris Milavica 👋

Dobrodošli u repozitorij mog ličnog web portfolija. Mašinski sam tehničar s više od sedam godina iskustva u proizvodnji i održavanju i student Inžinjerske informatike na Fakultetu za tehničke studije. Softver razvijam za stvarne potrebe na terenu i objavljujem ga pod imenom **HMCode** ([hmcode.ba](https://hmcode.ba)).

[**Posjetite moj portfolio uživo!**](https://harismili.github.io/portfolio/)

---

## 🚀 O projektu
Ovaj repozitorij sadrži izvorni kod za moju ličnu web stranicu. Stranica je napravljena koristeći čisti HTML5, CSS3 i malo JavaScripta (tamni mod, galerija slika), sa fokusom na profesionalni inžinjerski dizajn koristeći *maroon* i *platinum* paletu boja.

Stranica služi kao interaktivni CV i centralno mjesto za prikaz mojih projekata, iskustva, vještina i certifikata.

## 💻 Projekti

### LED Scoreboard (v2.6.0, u upotrebi)
Program za LED semafor u sportskoj dvorani, razvija se i kao diplomski rad. Radio je na utakmici odbojkaške Premier lige.
* **Platforme:** Windows & Android.
* **Tehnologije:** Dart & Flutter, Kotlin, WebSockets, RTMP, Inno Setup.
* **Istaknuto:** četiri sporta po zvaničnim pravilima, turniri na više terena, e-Scoresheet, OBS overlay i Overlay Studio, stream s telefona na YouTube i Facebook, automatska ažuriranja, 274 automatska testa.
* **Preuzimanje:** [instalacije za Windows i Android](https://github.com/harismili/led-scoreboard-releases/releases/latest) (potrebna je licenca).

### RankArena (v1.1.0, u upotrebi)
Rezultati streljane uživo na velikom ekranu, za SIUS elektronske mete (10 m zračna puška i pištolj). U upotrebi u Streljačkom klubu Tešanj.
* **Platforme:** Windows (centralni računar i agent na laptopima staza, i na Windowsu 7).
* **Tehnologije:** C# & .NET, WPF, WebView2, JavaScript, GSAP.
* **Istaknuto:** poredak, ekipe i finale po pravilima ISSF, prijave iz Excela, rezultati u PDF-u, više od 350 automatskih testova.
* **Preuzimanje:** [instalacije](https://github.com/harismili/rankarena-releases/releases/latest) (potrebna je licenca).

### Obilazak (v1.6.0, u produkciji)
Sistem za evidenciju obilazaka lokacija NFC tagom, u produkciji u javnom preduzeću u Sarajevu.
* **Platforme:** Android, web panel i server na Windows Serveru.
* **Tehnologije:** Kotlin & Jetpack Compose, TypeScript & React, Node.js, Firebase.
* **Istaknuto:** čekiranje i bez interneta, pregled uživo, upozorenja, mjesečni izvještaji, podešavanje telefona QR kodom, potpisana automatska ažuriranja.

### NetCam Toolkit (v0.10.0, zatvoreni test)
Android aplikacija za instalatere video nadzora, alarma i mreža.
* **Namjena:** Kalkulatori za projektovanje CCTV sistema (disk, PoE, pad napona, napajanje, DORI, UPS, subnet) i mrežni alati za teren.
* **Tehnologije:** Kotlin & Jetpack Compose, Hilt, Room, Coroutines, AdMob.
* **Istaknuto:** LAN skener s prepoznavanjem uređaja, ONVIF otkrivanje, RTSP generator, PDF izvještaj projekta.

### Fazor (v1.2.0, testiranje na Google Playu)
Android aplikacija za električare: od liste strujnih krugova sama nacrta jednopolnu šemu, sastavnicu i raspored u ormaru.
* **Tehnologije:** Kotlin & Jetpack Compose, Hilt, AdMob, čisti Kotlin modul za proračune i crtanje šeme.
* **Istaknuto:** provjere po IEC normama, balans faza, izvoz u PDF, CSV i DXF bez vanjskih biblioteka, 589 automatskih testova.

### hmcode.ba
Web stranica HMCode-a na bosanskom i engleskom: [hmcode.ba](https://hmcode.ba).
* **Tehnologije:** Astro, TypeScript, Cloudflare Workers (obrazac za upit s Turnstileom), Playwright.

## 📄 CV
* [CV na bosanskom (PDF)](Haris-Milavica-CV.pdf) · [CV in English (PDF)](Haris-Milavica-CV-EN.pdf)
* Izvornici za Word su u `cv/` (`Haris-Milavica-CV.docx`, `Haris-Milavica-CV-EN.docx`). Prave se iz `cv/build-cv.js` (`node cv/build-cv.js bs Haris-Milavica-CV.docx`, uz npm paket `docx`), a PDF se izvozi iz Worda ili LibreOfficea.

## 🛠️ Vještine i certifikati
* **Mobilne aplikacije:** Dart & Flutter (napredno), Kotlin, Jetpack Compose, Hilt, Room, Coroutines & Flow
* **Windows programi:** C# & .NET, WPF, WebView2, Windows servisi, Flutter za Windows
* **Web:** TypeScript, React, Vite, Astro, HTML & CSS, JavaScript
* **Backend i mreža:** Firebase, Node.js, Cloudflare Workers, WebSockets, TCP/UDP i multicast, RTMP stream
* **Testiranje:** flutter_test (unit, widget, golden), JUnit, xUnit, Vitest, Playwright, testovi Firestore pravila
* **Objava i alati:** Git & GitHub, Google Play Console, AdMob & UMP, Inno Setup, automatska ažuriranja (SHA-256, potpis)
* **Analiza podataka:** Napredni Microsoft Excel (ekspertiza u složenim logičkim funkcijama i ugniježđenim IFS formulama)
* **Certifikati:** Certificirani korisnik SIUS sistema (ISSF), uvjerenje za sigurno rukovanje kotlovskim postrojenjima

## ⚙️ Kako pokrenuti lokalno
Ako želite pregledati kod lokalno na svom računaru:
1. Klonirajte repozitorij: `git clone https://github.com/harismili/portfolio.git`
2. Otvorite folder u vašem editoru.
3. Pokrenite `index.html` u bilo kojem web pretraživaču.

---
*Dizajnirao i kodirao Haris Milavica.*
