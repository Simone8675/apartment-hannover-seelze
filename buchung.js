/* ====================================================================
   DER SCHALTER FÜR DIE ONLINE-BUCHUNG

   In dieser Datei steht genau eine Entscheidung: Läuft die
   Buchungsstrecke von Hostaway schon oder nicht? Startseite,
   Impressum UND Datenschutzerklärung richten sich alle danach.
   Deshalb gibt es den Schalter nur hier, an einer einzigen Stelle.

   ---------------------------------------------------------------
   AKTIV: false   (heutiger Zustand)
     · Im Buchungsbereich steht der Hinweiskasten "Platz für die
       Online-Buchung".
     · Kein Kalender, keine Kalender-Cookies.

   HINWEIS: Die Statistik (Microsoft Clarity) hat mit diesem
   Schalter nichts zu tun. Sie steckt in einer eigenen Datei,
   einwilligung.js, und wird getrennt abgefragt.

   AKTIV: true
     · Der Kalender von Hostaway wird eingebunden — aber erst,
       nachdem der Besucher zugestimmt hat.
     · Kalender-Banner und Ladekarte erscheinen von allein.
     · Die Datenschutzerklärung schaltet die Abschnitte
       "Einwilligung für den Buchungskalender" und
       "Online-Buchung" frei.

   ---------------------------------------------------------------
   SO WIRD EINGESCHALTET

   1. In Hostaway:  Booking Engine  >  Booking Widgets  >
      Iframe Generator  >  Get Code.

   2. Im angezeigten Code steht irgendwo  src="https://..."  .
      Die Adresse zwischen den Anführungszeichen kopieren und
      unten bei IFRAME_URL zwischen die Anführungszeichen setzen.

   3. Unten AKTIV von false auf true ändern.

   4. In der Datenschutzerklärung die golden markierte Stelle zum
      Zahlungsdienstleister ausfüllen. Sonst nichts.
   ==================================================================== */

var BUCHUNG = {

  AKTIV: false,

  IFRAME_URL: '',

  HOEHE: 900   /* Höhe des Kalenders in Pixeln.
                  Hostaway erlaubt hier keine Prozentangabe. */
};
