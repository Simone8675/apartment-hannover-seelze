/* ====================================================================
   EINWILLIGUNG FÜR DIE STATISTIK  (Microsoft Clarity)

   Diese Datei wird von allen sechs Seiten gelesen — deutsch wie
   englisch. Sie baut den Zustimmungs-Banner selbst zusammen, damit
   der Text nur an einer einzigen Stelle steht und die Fassungen
   nicht auseinanderlaufen können.

   ---------------------------------------------------------------
   DIE REGEL, UM DIE ES GEHT

   Clarity setzt Cookies und zeichnet auf, wie jemand die Seite
   benutzt. Nach § 25 Abs. 1 TDDDG darf so etwas in Deutschland
   erst NACH einer Einwilligung geladen werden — nicht vorher und
   nicht "solange bis jemand widerspricht".

   Deshalb steht der Clarity-Code hier unten in einer Funktion,
   die nur aufgerufen wird, wenn im Browser ein "ja" gespeichert
   ist. Vor der Zustimmung geht keine einzige Anfrage an Microsoft.

   Ablehnen muss genauso leicht sein wie Zustimmen: die beiden
   Knöpfe im Banner sind deshalb gleich groß und gleich sichtbar.

   ---------------------------------------------------------------
   WAS GESPEICHERT WIRD

   Nur die Entscheidung selbst, als Eintrag "statistik-einwilligung"
   im lokalen Speicher des Browsers ('ja' oder 'nein'). Die verlässt
   das Gerät nicht und ist nach § 25 Abs. 2 Nr. 2 TDDDG erlaubt,
   ohne zu fragen — sonst müsste der Banner bei jedem Seitenwechsel
   erneut erscheinen.

   ---------------------------------------------------------------
   WENN SICH ETWAS ÄNDERT

   · Anderes Clarity-Projekt:  unten CLARITY_ID austauschen.
   · Statistik ganz abschalten: CLARITY_ID leeren (''). Dann
     erscheint auch kein Banner mehr.
   · Weiterer Dienst (z. B. Google Ads): NICHT einfach in die
     Seite kopieren, sondern hier in ladeStatistik() bzw. in eine
     eigene Kategorie — und die Datenschutzerklärung ergänzen.
   ==================================================================== */

(function () {
  'use strict';

  var CLARITY_ID = 'y3x9thaoe2';
  var SCHLUESSEL = 'statistik-einwilligung';

  if (!CLARITY_ID) { return; }

  var en = (document.documentElement.lang || 'de').toLowerCase().indexOf('en') === 0;
  var datenschutzLink = en ? 'privacy.html' : 'datenschutz.html';
  /* Die englischen Seiten liegen in /en/, die Datenschutzseite also daneben.
     Auf den deutschen Seiten liegt sie im selben Ordner. Beides passt so. */

  var T = en ? {
    titel:  'Allow statistics?',
    text:   'This site works without cookies. With your consent we also use Microsoft ' +
            'Clarity, which shows us which parts of the page get read and where visitors ' +
            'get stuck. It sets cookies and sends data to Microsoft, including to the ' +
            'United States. Your choice is free and you can change it at any time. More in our ',
    dslink: 'privacy policy',
    ja:     'I agree',
    nein:   'Only necessary',
    fuss:   'Cookie settings'
  } : {
    titel:  'Statistik erlauben?',
    text:   'Diese Seite kommt ohne Cookies aus. Mit Ihrer Einwilligung setzen wir ' +
            'zusätzlich Microsoft Clarity ein — damit sehen wir, welche Bereiche der ' +
            'Seite gelesen werden und wo Besucher hängenbleiben. Dabei werden Cookies ' +
            'gesetzt und Daten an Microsoft übertragen, auch in die USA. Sie entscheiden ' +
            'frei und können Ihre Wahl jederzeit ändern. Mehr in der ',
    dslink: 'Datenschutzerklärung',
    ja:     'Einverstanden',
    nein:   'Nur notwendige',
    fuss:   'Cookie-Einstellungen'
  };

  var geladen = false;
  var banner = null;

  /* ---------- Speicher ---------- */
  function lies()  { try { return localStorage.getItem(SCHLUESSEL); } catch (e) { return null; } }
  function merke(w) { try { localStorage.setItem(SCHLUESSEL, w); } catch (e) {} }

  /* ---------- Clarity — läuft erst nach dem "ja" ---------- */
  function ladeStatistik() {
    if (geladen) { return; }
    geladen = true;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', CLARITY_ID);
  }

  /* ---------- Aussehen ---------- */
  function stilEinsetzen() {
    var s = document.createElement('style');
    s.textContent =
      '.cb { position: fixed; left: 0; right: 0; bottom: 0; z-index: 200;' +
      '  background: #434343; color: #F2EFE8; border-top: 2px solid #E5D1A6;' +
      '  box-shadow: 0 -8px 30px rgba(0,0,0,0.28);' +
      '  font-family: "Avenir Next", Avenir, Futura, "Century Gothic", "Trebuchet MS", sans-serif; }' +
      '.cb[hidden] { display: none; }' +
      '.cb-inner { max-width: 76rem; margin: 0 auto; padding: 1.1rem 1.5rem; display: flex;' +
      '  gap: 1rem 1.8rem; align-items: center; flex-wrap: wrap; justify-content: space-between; }' +
      '.cb-text { flex: 1 1 30rem; }' +
      '.cb-text strong { color: #FFFFFF; font-size: 1rem; display: block; margin-bottom: 0.25rem; }' +
      '.cb-text p { margin: 0; font-size: 0.9rem; line-height: 1.5; color: #C9C5BA; max-width: 48rem; }' +
      '.cb-text a { color: #E5D1A6; }' +
      '.cb-actions { display: flex; gap: 0.7rem; align-items: center; flex-wrap: wrap; }' +
      /* Beide Knöpfe gleich groß und gleich auffällig — Ablehnen darf
         nicht schwerer zu finden sein als Zustimmen. */
      '.cb-btn { font: inherit; font-weight: 700; font-size: 0.95rem; cursor: pointer;' +
      '  border-radius: 3px; padding: 0.78rem 1.5rem; border: 1px solid transparent; }' +
      '.cb-ja { background: #E5D1A6; color: #434343; border-color: #E5D1A6; }' +
      '.cb-ja:hover, .cb-ja:focus-visible { background: #EFE4C8; border-color: #EFE4C8; }' +
      '.cb-nein { background: transparent; color: #F2EFE8; border-color: rgba(255,255,255,0.55); }' +
      '.cb-nein:hover, .cb-nein:focus-visible { border-color: #E5D1A6; color: #E5D1A6; }' +
      '@media (max-width: 640px) { .cb-actions { width: 100%; }' +
      '  .cb-actions .cb-btn { flex: 1 1 auto; } }';
    document.head.appendChild(s);
  }

  function bannerBauen() {
    stilEinsetzen();
    banner = document.createElement('div');
    banner.className = 'cb';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', T.titel);
    banner.hidden = true;
    banner.innerHTML =
      '<div class="cb-inner">' +
        '<div class="cb-text"><strong>' + T.titel + '</strong>' +
          '<p>' + T.text + '<a href="' + datenschutzLink + '">' + T.dslink + '</a>.</p></div>' +
        '<div class="cb-actions">' +
          '<button type="button" class="cb-btn cb-ja">' + T.ja + '</button>' +
          '<button type="button" class="cb-btn cb-nein">' + T.nein + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(banner);
    banner.querySelector('.cb-ja').addEventListener('click', function () { antwort('ja'); });
    banner.querySelector('.cb-nein').addEventListener('click', function () { antwort('nein'); });
  }

  function zeigen() { if (banner) { banner.hidden = false; } }

  function antwort(wert) {
    merke(wert);
    if (banner) { banner.hidden = true; }
    if (wert === 'ja') {
      ladeStatistik();
    } else if (geladen) {
      /* Clarity läuft in dieser Seitenansicht schon. Sauber anhalten
         lässt es sich nur durch neu laden — danach startet es nicht mehr. */
      location.reload();
    }
  }

  /* ---------- Fußzeile: Link zum Ändern, auf jeder Seite ---------- */
  function fussLinkSetzen() {
    var vorhanden = document.getElementById('cookieLink');
    if (vorhanden) {
      var zeile = document.getElementById('cookieZeile');
      if (zeile) { zeile.hidden = false; }
      vorhanden.addEventListener('click', zeigen);
      return;
    }
    /* Auf Impressum und Datenschutz steht der Link als <a href="...#einwilligung">.
       Zeigt er auf dieselbe Seite, öffnen wir den Banner statt zu springen.
       Zeigt er auf die Datenschutzseite, bleibt es ein normaler Link. */
    var alt = document.querySelector('footer a[href^="#einwilligung"]');
    if (alt) {
      alt.addEventListener('click', function (e) { e.preventDefault(); zeigen(); });
    }
  }

  /* ---------- Widerrufsknopf in der Datenschutzerklärung ---------- */
  function widerrufKnopf() {
    var knopf = document.getElementById('statistikWiderrufBtn');
    if (!knopf) { return; }
    knopf.addEventListener('click', function () {
      merke('nein');
      var ok = document.getElementById('statistikWiderrufOk');
      if (ok) { ok.hidden = false; }
      knopf.disabled = true;
    });
  }

  function start() {
    bannerBauen();
    fussLinkSetzen();
    widerrufKnopf();

    var stand = lies();
    if (stand === 'ja') { ladeStatistik(); }
    else if (stand === null) { zeigen(); }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
