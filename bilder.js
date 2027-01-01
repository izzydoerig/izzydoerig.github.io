/* =====================================================================
   BILDER: die zentrale Bildverwaltung.

   Jedes Bild hat hier einen festen Platz mit einem Namen, zum Beispiel
   'leinen.abb1' (Projekt «Leinen & Faden», Abbildung 1).

   SO TAUSCHST DU EIN BILD AUS
   1. Lege deine Datei in den Ordner  bilder/  (zum Beispiel bilder/leinen-1.jpg).
   2. Trage den Pfad bei  src  ein:   src:'bilder/leinen-1.jpg'
   3. Sobald  src  gefüllt ist, verschwindet das Platzhalterbild.
      Bleibt  src  leer (''), siehst du weiter das gezeichnete Platzhalterbild.

   Wichtig: Bilder müssen als Dateien im Ordner  bilder/  liegen. Adressen
   aus dem Internet werden in dieser Vorschau nicht geladen.

   FELDER
   src          Pfad zur Bilddatei, oder '' für den Platzhalter
   alt          kurze Bildbeschreibung (für Screenreader und wenn ein Bild fehlt)
   format       Seitenverhältnis auf dem Desktop: '4/5' Hochformat, '1/1' quadratisch,
                '3/2' Querformat, '16/9' oder '21/9' sehr breit
   formatMobil  (optional) anderes Seitenverhältnis auf dem Smartphone
   fokus        (optional) welcher Bildausschnitt sichtbar bleibt, wenn das Bild
                zugeschnitten wird: '50% 50%' Mitte, '50% 20%' eher oben,
                '20% 50%' eher links
   platzhalter  nur für die gezeichneten Platzhalter (kann nach dem Einsetzen
                eines Fotos stehen bleiben oder gelöscht werden)

   GRÖSSE UND PLATZ eines Bildes auf der Seite stehen in inhalt.js
   (Spalten, Reihenfolge). Das Seitenverhältnis steht hier.
   ===================================================================== */
const BILDER = {

  /* ---------- Hero (Seite «Work», oben rechts neben dem Titel) ---------- */
  'hero.collage':   { src:'', alt:'Papiercollage', format:'4/5', platzhalter:{motiv:'collage',farbe:'blau',seed:'scrap'} },

  /* ---------- About ---------- */
  'about.portrait': { src:'bilder/about-portrait.jpg', alt:'Isabelle Dörig lächelt, hält die Hand schützend über die Augen und trägt eine Kamera, im Hintergrund Felsen und Meer', format:'1/1', fokus:'50% 100%' },

  /* ---------- Projekt 1: Leinen & Faden ---------- */
  'leinen.vorschau':  { src:'bilder/leinen-vorschau.jpg', alt:'Mit weisser Folie überspannter Folientunnel im Morgenlicht, Reif auf dem Gras', format:'3/4', platzhalter:{motiv:'buch',farbe:'oliv',seed:'leinenv'} },
  'leinen.vorschau2': { src:'bilder/leinen-vorschau2.jpg', alt:'Detail einer Folie mit rostiger Stange, dahinter durchscheinende Pflanzen', format:'3/4', platzhalter:{motiv:'collage',farbe:'creme',seed:'leinenu'} },
  'leinen.abb1': { src:'bilder/raureif-01.jpg', alt:'Gartenhandschuhe auf einer Zinkwanne mit Wasser und Pflanzenresten', format:'3/4', platzhalter:{motiv:'foto',farbe:'braun',seed:'raureif1'} },
  'leinen.abb2': { src:'bilder/raureif-02.jpg', alt:'Junge Pflanze mit gefleckten gelbgrünen Blättern vor rot gefärbtem Laub', format:'3/4', platzhalter:{motiv:'foto',farbe:'braun',seed:'raureif2'} },
  'leinen.abb3': { src:'bilder/raureif-03.jpg', alt:'Zwei rote Tomaten auf Erde mit Stroh im Folientunnel', format:'3/4', platzhalter:{motiv:'foto',farbe:'braun',seed:'raureif3'} },
  'leinen.abb4': { src:'bilder/raureif-04.jpg', alt:'Rechen und Spaten im Folientunnel, draussen Raureif', format:'3/4', platzhalter:{motiv:'foto',farbe:'braun',seed:'raureif4'} },
  'leinen.abb5': { src:'bilder/raureif-05.jpg', alt:'Mit weisser Folie überspannter Folientunnel im Morgenlicht, Reif auf dem Gras', format:'3/4', platzhalter:{motiv:'foto',farbe:'braun',seed:'raureif5'} },
  'leinen.abb6': { src:'bilder/raureif-06.jpg', alt:'Detail einer Folie mit rostiger Stange, dahinter durchscheinende Pflanzen', format:'3/4', platzhalter:{motiv:'foto',farbe:'braun',seed:'raureif6'} },
  'leinen.abb7': { src:'bilder/raureif-07.jpg', alt:'Metallklammer an der Folie, daneben eine blaue Schnur', format:'3/4', platzhalter:{motiv:'foto',farbe:'braun',seed:'raureif7'} },
  'leinen.abb8': { src:'bilder/raureif-08.jpg', alt:'Gefrorene orange Schoten an einem Draht mit Raureif', format:'3/4', platzhalter:{motiv:'foto',farbe:'braun',seed:'raureif8'} },
  'leinen.abb9': { src:'bilder/raureif-09.jpg', alt:'Gelber Apfel im Gras mit Raureif', format:'3/4', platzhalter:{motiv:'foto',farbe:'braun',seed:'raureif9'} },
  'leinen.abb10': { src:'bilder/raureif-10.jpg', alt:'Ente mit ausgebreiteten Flügeln auf einer Wiese mit Raureif', format:'3/4', platzhalter:{motiv:'foto',farbe:'braun',seed:'raureif10'} },

  /* ---------- Projekt 2: Unmonotone ---------- */
  'stillepost.vorschau':  { src:'bilder/unmonotone-vorschau.jpg', alt:'Alter Bugholzstuhl mit einem Büchlein und einem Heft auf der Sitzfläche, daneben ein Röhrenmonitor auf einem Stück Stoff', format:'3/4', platzhalter:{motiv:'typo',farbe:'ziegel',text:'S',seed:'stillepostv'} },
  'stillepost.vorschau2': { src:'bilder/unmonotone-hover.jpg', alt:'Aufsicht auf die Sitzfläche des Stuhls mit grauem Büchlein und aufgeschlagenem Heft mit Fadenheftung', format:'3/4', fokus:'32% 50%', platzhalter:{motiv:'buch',farbe:'creme',seed:'stillepostz'} },
  'stillepost.abb1': { src:'', alt:'Titelseite',                     format:'3/4',  platzhalter:{motiv:'typo',farbe:'ziegel',text:'S',seed:'stillepost1'} },
  'stillepost.abb2': { src:'', alt:'Aufschlag mit verrutschtem Raster', format:'16/10', platzhalter:{motiv:'buch',farbe:'creme',seed:'stillepost3'} },
  'stillepost.abb3': { src:'', alt:'Zwischentitel',                  format:'1/1',  platzhalter:{motiv:'muster',farbe:'ziegel',seed:'stillepost4s0'} },
  'stillepost.abb4': { src:'', alt:'Zwischentitel',                  format:'1/1',  platzhalter:{motiv:'typo',farbe:'schwarz',text:'?',seed:'stillepost4s1'} },
  'stillepost.abb5': { src:'', alt:'Zwischentitel',                  format:'1/1',  platzhalter:{motiv:'collage',farbe:'grau',seed:'stillepost4s2'} },

  /* ---------- Projekt 3: Kontaktbögen ---------- */
  'kontaktboegen.vorschau':  { src:'bilder/egg-and-sound-vorschau.jpg', alt:'Fahrradhelm, der mit grauen Eierkartons beklebt ist, auf weissem Stoff vor heller Wand', format:'4/3', platzhalter:{motiv:'kontakt',farbe:'schwarz',seed:'kontaktboegenv'} },
  'kontaktboegen.vorschau2': { src:'', alt:'Handabzug',     format:'3/2', platzhalter:{motiv:'foto',farbe:'olive',seed:'kontaktboegenz'} },
  'kontaktboegen.abb1': { src:'bilder/egg-and-sound-vorschau.jpg', alt:'Fahrradhelm, der mit grauen Eierkartons beklebt ist, auf weissem Stoff vor heller Wand', format:'4/3' },
  'kontaktboegen.abb2': { src:'bilder/egg-and-sound-02.jpg', alt:'Draufsicht auf einen mit Eierkartons beklebten Helm auf weissem Stoff', format:'4/3' },
  'kontaktboegen.abb3': { src:'bilder/egg-and-sound-03.jpg', alt:'Person mit Sonnenbrille trägt frontal den Helm aus Eierkartons', format:'4/3' },
  'kontaktboegen.abb4': { src:'bilder/egg-and-sound-04.jpg', alt:'Person mit Sonnenbrille trägt den Helm aus Eierkartons, im Profil', format:'4/3' },

  /* ---------- Projekt 4: Alphabet aus Abfall ---------- */
  'alphabet.vorschau': { src:'bilder/collagewelten-vorschau.jpg', alt:'Collage: kopflose Figuren aus Papier stehen auf Eisbergen und auf einer aufgeschnittenen Grapefruit', format:'2146/2576', platzhalter:{motiv:'typo',farbe:'creme',text:'A',seed:'alphabetv'} },
  'alphabet.abb1': { src:'bilder/collagewelten-01.jpg', alt:'Collage: kopflose Figuren aus Papier stehen auf Eisbergen und auf einer aufgeschnittenen Grapefruit', format:'5/6', platzhalter:{motiv:'collage',farbe:'creme',seed:'collagew1'} },
  'alphabet.abb2': { src:'bilder/collagewelten-02.jpg', alt:'Collage: ein ufoförmiges Haus am Meer, darüber schweben Heidelbeeren, auf dem Dach stehen zwei dunkle Gestalten mit Laserschwertern', format:'5/6', platzhalter:{motiv:'collage',farbe:'creme',seed:'collagew2'} },
  'alphabet.abb3': { src:'bilder/collagewelten-03.jpg', alt:'Collage: ein Türrahmen vor einer Tapete, im Rahmen und davor fliegen Wildgänse über eine Berglandschaft, auf den Felsen sitzen zwei Hunde', format:'5/6', platzhalter:{motiv:'collage',farbe:'creme',seed:'collagew3'} },
  'alphabet.abb4': { src:'bilder/collagewelten-04.jpg', alt:'Collage: eine Figur schwebt mit einem Schirm über einer Berglandschaft, ein gemusterter Teppich hängt über einen Felsen', format:'5/6', platzhalter:{motiv:'collage',farbe:'creme',seed:'collagew4'} },
  'alphabet.abb5': { src:'bilder/collagewelten-05.jpg', alt:'Collage: ein Pferd steht auf einem rot karierten Kissen, daneben Kürbisblüten und eine Zange, im Hintergrund ein Fenster in den Wolken', format:'5/6', platzhalter:{motiv:'collage',farbe:'creme',seed:'collagew5'} },
  'alphabet.abb6': { src:'bilder/collagewelten-06.jpg', alt:'Collage: ein Mann im silbernen Anzug geht über einen Sandweg am Meer, neben ihm steht ein spiegelndes Ei', format:'5/6', platzhalter:{motiv:'collage',farbe:'creme',seed:'collagew6'} },
  'alphabet.abb7': { src:'bilder/collagewelten-07.jpg', alt:'Collage: zwei Wanderer mit Rucksack gehen zwischen weissen Regalen mit Gläsern über eine Eislandschaft', format:'5/6', platzhalter:{motiv:'collage',farbe:'creme',seed:'collagew7'} },
  'alphabet.abb8': { src:'bilder/collagewelten-08.jpg', alt:'Collage: eine Frau in Rock lehnt sich an ein Fenster zum stürmischen Meer, darüber zwei leuchtende Kugeln, daneben Gummistiefel auf einem Teppich', format:'5/6', platzhalter:{motiv:'collage',farbe:'creme',seed:'collagew8'} },

  /* ---------- Projekt 5: Schnittmuster ---------- */
  'schnittmuster.vorschau':  { src:'bilder/suechtig-vorschau.jpg', alt:'Weisse Gipsskulptur in Form einer umgekippten Dose, aus der ein beschriebenes Stoffband auf den Boden fliesst', format:'1/1', fokus:'50% 72%', platzhalter:{motiv:'collage',farbe:'creme',seed:'schnittmusterv'} },
  'schnittmuster.vorschau2': { src:'', alt:'Siebdruck', format:'1/1', platzhalter:{motiv:'muster',farbe:'rost',seed:'schnittmusterz'} },
  'schnittmuster.abb1': { src:'', alt:'Collage, Scan, A3',  format:'1/1', platzhalter:{motiv:'collage',farbe:'creme',seed:'schnittmuster0'} },
  'schnittmuster.abb2': { src:'', alt:'Siebdruck, 3 Farben', format:'4/5', platzhalter:{motiv:'muster',farbe:'rost',seed:'schnittmuster1'} },
  'schnittmuster.abb3': { src:'', alt:'Variante', format:'4/5', platzhalter:{motiv:'collage',farbe:'oliv',seed:'schnittmuster3s0'} },
  'schnittmuster.abb4': { src:'', alt:'Variante', format:'4/5', platzhalter:{motiv:'collage',farbe:'ziegel',seed:'schnittmuster3s1'} },

  /* ---------- Projekt 6: Lehrstück ---------- */
  'lehrstueck.vorschau':  { src:'', alt:'Material-Set', format:'4/5', platzhalter:{motiv:'flaeche',farbe:'oliv',seed:'lehrstueckv'} },
  'lehrstueck.vorschau2': { src:'', alt:'Arbeiten aus dem Workshop', format:'4/5', platzhalter:{motiv:'collage',farbe:'oliv',seed:'lehrstueckz'} },
  'lehrstueck.abb1': { src:'', alt:'Material-Set', format:'4/3', platzhalter:{motiv:'flaeche',farbe:'oliv',seed:'lehrstueck0'} },
  'lehrstueck.abb2': { src:'', alt:'Arbeit aus dem Workshop', format:'1/1', platzhalter:{motiv:'collage',farbe:'creme',seed:'lehrstueck3s0'} },
  'lehrstueck.abb3': { src:'', alt:'Arbeit aus dem Workshop', format:'1/1', platzhalter:{motiv:'zeichnung',farbe:'oliv',seed:'lehrstueck3s1'} },
  'lehrstueck.abb4': { src:'', alt:'Arbeit aus dem Workshop', format:'1/1', platzhalter:{motiv:'muster',farbe:'oliv',seed:'lehrstueck3s2'} },

  /* ---------- Projekt 7: Wartezimmer ---------- */
  'wartezimmer.vorschau':  { src:'', alt:'Zeichnung',  format:'4/3', platzhalter:{motiv:'zeichnung',farbe:'braun',seed:'wartezimmerv'} },
  'wartezimmer.vorschau2': { src:'', alt:'Risograph',  format:'4/3', platzhalter:{motiv:'muster',farbe:'ziegel',seed:'wartezimmerz'} },
  'wartezimmer.abb1': { src:'', alt:'Tusche auf Papier',    format:'4/5', platzhalter:{motiv:'zeichnung',farbe:'braun',seed:'wartezimmer0'} },
  'wartezimmer.abb2': { src:'', alt:'Risograph, Ziegelrot', format:'3/2', platzhalter:{motiv:'zeichnung',farbe:'ziegel',seed:'wartezimmer2'} },
  'unscripted.vorschau': { src:'bilder/unscripted-01.jpg', alt:'Person in transparente Folie gehüllt, einen Arm nach oben gestreckt, auf einer Wiese im Nebel', format:'2/3' },
  'unscripted.abb1': { src:'bilder/unscripted-01.jpg', alt:'Person in transparente Folie gehüllt, einen Arm nach oben gestreckt, auf einer Wiese im Nebel', format:'2/3' },
  'unscripted.abb2': { src:'bilder/unscripted-02.jpg', alt:'Person in Folie gehüllt beugt sich im Nebel nach hinten, die Folie weht lang nach rechts', format:'2/3' },
  'unscripted.abb3': { src:'bilder/unscripted-03.jpg', alt:'Gesicht hinter Folie, der Mund zu einem Schrei geöffnet, eine Hand über der Stirn', format:'2/3' },
  'unscripted.abb4': { src:'bilder/unscripted-04.jpg', alt:'Porträt einer Person, die Folie spannt sich als weisse Fläche über den Kopf', format:'2/3' },
  'unscripted.abb5': { src:'bilder/unscripted-05.jpg', alt:'Gesicht im Profil hinter dünner Folie, die Züge verschwimmen', format:'2/3' },
  'unscripted.abb6': { src:'bilder/unscripted-06.jpg', alt:'Hände drücken von innen gegen die Folie, die den Körper umhüllt', format:'2/3' }
};
