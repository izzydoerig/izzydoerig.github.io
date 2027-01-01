/* =====================================================================
   INHALT: alle Texte der Webseite, die Reihenfolge und die Anordnung.
   Die Bilder selbst stehen in bilder.js.

   Die Datei ist nach den Bereichen der Seite gegliedert:
     1  header       Name oben links und Navigation
     2  umschlag     Texte auf dem Umschlag (Startbildschirm)
     3  hero         Titel und Einleitung der Seite «Work»
     4  portfolio    Reihenfolge und Anordnung der Projekte auf der Übersicht
     5  projekte     Texte und Bildanordnung jedes Projekts
     6  about        Seite «About»
     7  contact      Seite «Contact»
     8  footer       Fusszeile
     9  beschriftungen  kleine Wörter wie «Jahr», «Kategorie», «Adresse kopieren»

   Texte dürfen <em>kursiv</em> und <br> für Zeilenumbrüche enthalten.
   Zwischen Anführungszeichen ' ' bleiben, nichts anderes löschen.
   Ein Apostroph im Text bitte so schreiben: \'
   ===================================================================== */
const INHALT = {

  /* ---------- 1  HEADER ---------- */
  header: {
    name: 'Isabelle Dörig',
    untertitel: 'Portfolio 2024–2026',
    /* ziel: work, about oder contact (nicht ändern), text: was in der Lasche steht */
    navigation: [
      { ziel:'work',    text:'Work' },
      { ziel:'about',   text:'About' },
      { ziel:'contact', text:'Contact' }
    ]
  },

  /* ---------- 2  UMSCHLAG ---------- */
  umschlag: {
    ariaLabel: 'Portfolio öffnen: Isabelle Dörig, 2024 bis 2026',   // Beschreibung für Screenreader
    etikettOben: 'Portfolio',
    etikettName: 'Isabelle Dörig',
    etikettJahre: '2024–2026',
    hinweis: 'zum Öffnen berühren',
    ueberspringen: 'Überspringen',
    deckblattKlein: 'Auswahl<br>2024–2026',     // Deckblatt, das aus dem Umschlag gezogen wird
    deckblattTitel: 'Arbeiten',
    zwischenblatt: 'Auswahl'
  },

  /* ---------- 3  HERO (oben auf «Work») ---------- */
  hero: {
    titel: 'Arbeiten',                 // die Zahl in Klammern wird automatisch gezählt
    vorwort: 'Eine Auswahl von Arbeiten zwischen <em>Papier</em> und Bildschirm: Bücher, Magazine, Fotografien, Zeichnungen und Experimente.',
    zettel: 'Auswahl 2024–2026',       // kleine Notiz auf dem Papierzettel neben dem Titel
    filterAlle: 'Alle',
    filterBeschriftung: 'Nach Medium ordnen'
  },

  /* ---------- 4  PORTFOLIO: Reihenfolge und Anordnung auf der Übersicht ----------
     Die Zeilen von oben nach unten bestimmen die Reihenfolge. Die Nummern 01, 02 …
     werden automatisch vergeben. Eine Zeile verschieben = ein Projekt verschieben.

     projekt   Name (id) des Projekts aus dem Bereich «projekte»
     spalte    Breite und Platz auf dem Desktop. Das Raster hat 12 Spalten:
               '1 / 8' = von Spalte 1 bis Ende Spalte 7 (breit),
               '9 / 13' = rechts aussen (schmal)
     mobil     dasselbe für das Smartphone, mit 6 Spalten: '1 / 7' = volle Breite
     versatz   (optional) Abstand nach oben, zum Beispiel '7rem'
     drehung   (optional) leichte Schräglage in Grad, zum Beispiel -1 oder 2
     notiz     statt eines Projekts: ein Papierzettel mit Text
     typo      statt eines Projekts: ein grosses Wort als typografisches Element   */
  portfolio: {
    uebersicht: [
      { projekt:'leinen',        spalte:'2 / 8',   mobil:'2 / 6' },
      { notiz:'Bilder und Texte sind Platzhalter und lassen sich einfach austauschen.', spalte:'2 / 6', mobil:'1 / 6', drehung:-2, oben:true },
      { projekt:'stillepost',    spalte:'8 / 13',  mobil:'2 / 7', versatz:'9rem', drehung:1 },
      { projekt:'kontaktboegen', spalte:'2 / 10',  mobil:'1 / 7' },
      { projekt:'alphabet',      spalte:'1 / 6',   mobil:'1 / 5', versatz:'1rem' },
      { projekt:'schnittmuster', spalte:'7 / 13',  mobil:'3 / 7', versatz:'5rem', drehung:-1 },
      { projekt:'unscripted',    spalte:'2 / 7',   mobil:'1 / 5' },
      { typo:'Blättern', spalte:'1 / 9', mobil:'1 / 7', versatz:'7rem' },
      { projekt:'lehrstueck',    spalte:'1 / 7',   mobil:'1 / 6' },
      { projekt:'wartezimmer',   spalte:'8 / 13',  mobil:'2 / 7', versatz:'9rem' }
    ]
  },

  /* ---------- 5  PROJEKTE ----------
     Ein neues Projekt: einen ganzen Block kopieren, eine neue id vergeben (nur
     kleine Buchstaben und Ziffern, keine Umlaute), Texte ersetzen, passende Bilder
     in bilder.js anlegen und das Projekt im Bereich «portfolio» einreihen.

     Kopf des Projekts
       titel, jahr, kategorie, technik, text
       medium    Stichwörter für den Filter auf der Übersicht
       stil      'serif' = Titel kursiv, 'schmal' = Titel aufrecht

     vorschau (Bild auf der Übersicht)
       bild          Bildname aus bilder.js
       zweitbild     (optional) zweites Bild
       zweitbildArt  'hover' = erscheint beim Darüberfahren, 'ueberlagert' = liegt als kleines Foto darüber
       klebeband     true = Klebestreifen auf dem Bild

     seiten (die Bausteine der Projektseite, von oben nach unten)
       typ 'bild'     ein Bild:     bild:'name'
       typ 'serie'    mehrere Bilder nebeneinander:  bilder:['name1','name2','name3']
       typ 'text'     Fliesstext
       typ 'zitat'    grosses Zitat
       typ 'notiz'    Papierzettel mit Notiz
       typ 'typo'     grosse Wörter, jede Zeile ein Eintrag: zeilen:['Stille','Post']
       spalte / mobil / versatz / drehung  wie im Bereich «portfolio»
       beschriftung   kleine Bildunterschrift                                     */
  projekte: [
    { id:'leinen', titel:'Raureif', stil:'serif', jahr:'2025', kategorie:'Fotoserie', medium:['Foto'],
      technik:'spiegellose Systemkamera, Lightroom',
      text:'Die Serie erzählt von Übergängen: von flüssig zu fest, von sichtbar zu verborgen, von außen nach innen. Regen und Raureif sind keine Gegensätze, sondern aufeinanderfolgende Kapitel desselben Zyklus. Beide nähren, beide verändern, beide hinterlassen Spuren.',
      vorschau:{ bild:'leinen.vorschau', zweitbild:'leinen.vorschau2', zweitbildArt:'ueberlagert', klebeband:true },
      seiten:[
        { typ:'serie', bilder:['leinen.abb1','leinen.abb2'], spalte:'2 / 12', mobil:'1 / 7' },
        { typ:'serie', bilder:['leinen.abb3','leinen.abb4'], spalte:'2 / 12', mobil:'1 / 7' },
        { typ:'serie', bilder:['leinen.abb5','leinen.abb6'], spalte:'2 / 12', mobil:'1 / 7' },
        { typ:'serie', bilder:['leinen.abb7','leinen.abb8'], spalte:'2 / 12', mobil:'1 / 7' },
        { typ:'serie', bilder:['leinen.abb9','leinen.abb10'], spalte:'2 / 12', mobil:'1 / 7' }
      ]},

    { id:'stillepost', titel:'Unmonotone', stil:'schmal', jahr:'2026', kategorie:'Booklet', medium:['Print','Editorial'],
      technik:'Booklet, Video',
      text:'Dieses Booklet enthält eine Sammlung von Scores, die dazu einladen, die gewohnten Muster des Alltags zu durchbrechen. So können vielleicht unerwartete Zusammenhänge aufgedeckt, Kreativität angeregt und im scheinbar Gewöhnlichen neue Bedeutung gefunden werden.',
      vorschau:{ bild:'stillepost.vorschau', zweitbild:'stillepost.vorschau2', zweitbildArt:'hover' },
      seiten:[
        { typ:'typo', zeilen:['rethink','the','everyday'], spalte:'1 / 13', mobil:'1 / 7' },
        { typ:'bild', bild:'stillepost.abb1', spalte:'2 / 7', mobil:'1 / 5', beschriftung:'Abb. 1  Titelseite' },
        { typ:'zitat', text:'Aus „ich komme später“ wurde „ich komme nie“.', spalte:'8 / 13', mobil:'2 / 7' },
        { typ:'bild', bild:'stillepost.abb2', spalte:'3 / 11', mobil:'1 / 7', beschriftung:'Abb. 2  Aufschlag mit verrutschtem Raster' },
        { typ:'serie', bilder:['stillepost.abb3','stillepost.abb4','stillepost.abb5'], spalte:'1 / 9', mobil:'1 / 7', beschriftung:'Abb. 3–5  Zwischentitel' }
      ]},

    { id:'kontaktboegen', titel:'Safe and Sound', stil:'serif', jahr:'2024', kategorie:'Konzept- und 3D-Arbeit', medium:['Foto','Analog'],
      technik:'35-mm-Film, Handabzug',
      text:'Zwölf Wochen, ein Film pro Woche, kein Zurückspulen. Die Kontaktbögen werden nicht ausgewählt, sondern gezeigt, mitsamt Fehlern und Lichteinfall.',
      vorschau:{ bild:'kontaktboegen.vorschau', zweitbild:'kontaktboegen.vorschau2', zweitbildArt:'hover' },
      seiten:[
        { typ:'bild', bild:'kontaktboegen.abb1', spalte:'1 / 13', mobil:'1 / 7', breite:'80%', ausrichtung:'center' },
        { typ:'text', text:'Der Film endet, wenn er endet. Die letzten Bilder sind oft die besten, weil niemand mehr darauf achtet.', spalte:'2 / 7', mobil:'1 / 7' },
        { typ:'bild', bild:'kontaktboegen.abb2', spalte:'2 / 12', mobil:'1 / 7' },
        { typ:'serie', bilder:['kontaktboegen.abb3','kontaktboegen.abb4'], spalte:'1 / 13', mobil:'1 / 7' }
      ]},

    { id:'alphabet', titel:'Collagewelten', stil:'schmal', jahr:'2025', kategorie:'Collage', medium:['Experiment','Zeichnung'],
      technik:'Collage auf Papier',
      text:'Sich von der Wahrnehmung leiten zu lassen und in Bildwelten einzutauchen war meine einzige selbst gesetzte Richtlinie bei dieser Arbeit. So entstanden verschiedene eigene kleine Welten aus Material, welches ich im Basler "Bücherbrocki" und eigenen alten Zeitschriften zusammengesammelt habe.',
      vorschau:{ bild:'alphabet.vorschau' },
      seiten:[
        { typ:'bild', bild:'alphabet.abb1', spalte:'2 / 7', mobil:'1 / 4', breite:'90%', ausrichtung:'start' },
        { typ:'bild', bild:'alphabet.abb2', spalte:'7 / 12', mobil:'4 / 7', versatz:'5rem', breite:'90%', ausrichtung:'start' },
        { typ:'bild', bild:'alphabet.abb3', spalte:'2 / 7', mobil:'1 / 4', breite:'90%', ausrichtung:'end' },
        { typ:'bild', bild:'alphabet.abb4', spalte:'7 / 12', mobil:'4 / 7', versatz:'5rem', breite:'90%', ausrichtung:'end' },
        { typ:'bild', bild:'alphabet.abb5', spalte:'2 / 7', mobil:'1 / 4', breite:'90%', ausrichtung:'start' },
        { typ:'bild', bild:'alphabet.abb6', spalte:'7 / 12', mobil:'4 / 7', versatz:'5rem', breite:'90%', ausrichtung:'start' },
        { typ:'bild', bild:'alphabet.abb7', spalte:'2 / 7', mobil:'1 / 4', breite:'90%', ausrichtung:'end' },
        { typ:'bild', bild:'alphabet.abb8', spalte:'7 / 12', mobil:'4 / 7', versatz:'5rem', breite:'90%', ausrichtung:'end' }
      ]},

    { id:'schnittmuster', titel:'Süchtig', stil:'serif', jahr:'2025', kategorie:'Gipsprojekt zum Thema Scheitern', medium:['Experiment','Print'],
      technik:'Collage, Scan, Siebdruck',
      text:'Collagen aus Schnittmusterbögen, Zeitungsrändern und eigenen Zeichnungen. Gescannt, übereinandergelegt und als dreifarbiger Siebdruck wiederholt.',
      vorschau:{ bild:'schnittmuster.vorschau', zweitbild:'schnittmuster.vorschau2', zweitbildArt:'hover', klebeband:true },
      seiten:[
        { typ:'bild', bild:'schnittmuster.abb1', spalte:'2 / 10', mobil:'1 / 7', beschriftung:'Abb. 1  Collage, Scan, A3' },
        { typ:'bild', bild:'schnittmuster.abb2', spalte:'8 / 13', mobil:'3 / 7', versatz:'-6rem', drehung:2, klein:true, klebeband:true, beschriftung:'Abb. 2  Siebdruck, 3 Farben' },
        { typ:'notiz', text:'immer erst schneiden, dann denken', spalte:'2 / 7', mobil:'1 / 6' },
        { typ:'serie', bilder:['schnittmuster.abb3','schnittmuster.abb4'], spalte:'4 / 12', mobil:'1 / 7', beschriftung:'Abb. 3–4  Varianten' }
      ]},

    { id:'lehrstueck', titel:'Stift auf Papier', stil:'schmal', jahr:'2026', kategorie:'Sammlung von gezeichneten Arbeiten', medium:['Vermittlung','Experiment'],
      technik:'Workshop-Konzept, Material-Set',
      text:'Ein Workshop-Konzept für Jugendliche: Wie fühlt sich ein Layout an, bevor man es sieht? Mit Material-Set aus Papier, Folie und Schnur.',
      vorschau:{ bild:'lehrstueck.vorschau', zweitbild:'lehrstueck.vorschau2', zweitbildArt:'hover' },
      seiten:[
        { typ:'bild', bild:'lehrstueck.abb1', spalte:'1 / 8', mobil:'1 / 7', beschriftung:'Abb. 1  Material-Set' },
        { typ:'text', text:'Die Teilnehmenden gestalten zuerst mit den Händen. Erst danach kommt die Frage, wie man das alles nennt.', spalte:'9 / 13', mobil:'2 / 7' },
        { typ:'typo', zeilen:['Hände','zuerst'], spalte:'2 / 13', mobil:'1 / 7' },
        { typ:'serie', bilder:['lehrstueck.abb2','lehrstueck.abb3','lehrstueck.abb4'], spalte:'3 / 12', mobil:'1 / 7', beschriftung:'Abb. 2–4  Arbeiten aus dem Workshop' }
      ]},

    { id:'wartezimmer', titel:'Wartezimmer', stil:'serif', jahr:'2025', kategorie:'Illustration', medium:['Zeichnung','Print'],
      technik:'Tusche, Bleistift, Risograph',
      text:'Eine Zeichnungsserie über das Warten: Stühle, Zeitschriften, Pflanzen und die Zeit dazwischen. Als Risograph-Heft in zwei Farben gedruckt.',
      vorschau:{ bild:'wartezimmer.vorschau', zweitbild:'wartezimmer.vorschau2', zweitbildArt:'hover' },
      seiten:[
        { typ:'bild', bild:'wartezimmer.abb1', spalte:'1 / 8', mobil:'1 / 7', beschriftung:'Abb. 1  Tusche auf Papier' },
        { typ:'zitat', text:'Zehn Minuten sind lang, wenn man sie zählt.', spalte:'8 / 13', mobil:'2 / 7' },
        { typ:'bild', bild:'wartezimmer.abb2', spalte:'4 / 12', mobil:'1 / 7', drehung:-1, beschriftung:'Abb. 2  Risograph, Ziegelrot' }
      ]},

    { id:'unscripted', titel:'Unscripted', stil:'serif', jahr:'2024', kategorie:'Kategorie', medium:['Experiment'],
      technik:'Technik',
      text:'Platzhaltertext: hier steht später die Beschreibung des Projekts.',
      vorschau:{ bild:'unscripted.vorschau' },
      seiten:[
        { typ:'serie', bilder:['unscripted.abb1','unscripted.abb2'], spalte:'2 / 12', mobil:'1 / 7' },
        { typ:'serie', bilder:['unscripted.abb3','unscripted.abb4'], spalte:'2 / 12', mobil:'1 / 7' },
        { typ:'serie', bilder:['unscripted.abb5','unscripted.abb6'], spalte:'2 / 12', mobil:'1 / 7' }
      ]}
  ],

  /* ---------- 6  ABOUT ---------- */
  about: {
    /* Das Portrait steht in bilder.js unter 'about.portrait' */
    portraitBeschriftung: 'Abb. 1  Isabelle Dörig',
    senkrecht: 'About',                // grosses senkrechtes Wort neben dem Portrait
    lead: 'Ich gestalte, was man <em>anfassen</em> kann, und manchmal auch, was nur so aussieht.',
    bio: [
      'Ich studiere Art Education und arbeite in Grafikdesign, Editorial Design und Buchgestaltung, in Fotografie und Bildbearbeitung, in Illustration und Zeichnung und in experimentellen, handwerklichen Projekten.',
      'Am liebsten beginne ich auf Papier: mit Scans, Resten, Fehldrucken und Notizen. Erst später kommt der Rechner dazu, der alles genauer macht und manches ruhiger.',
      'Dieses Portfolio ist als Umschlag gedacht, den man öffnet und durchblättert. Platzhaltertext: hier steht später deine eigene Biografie.'
    ],
    signatur: 'Isabelle Dörig',        // erscheint in Schreibschrift unter dem Text
    felderTitel: 'Arbeitsfelder',
    felder: [
      ['Grafikdesign','Identität, Plakat, Layout'],
      ['Editorial & Buch','Magazin, Künstlerbuch, Heftung'],
      ['Fotografie','analog und digital, Bildbearbeitung'],
      ['Illustration','Zeichnung, Tusche, Risograph'],
      ['Experiment','Collage, Siebdruck, Material'],
      ['Vermittlung','Art Education, Workshops']
    ],
    notiz: 'danke fürs Blättern'
  },

  /* ---------- 7  CONTACT ---------- */
  contact: {
    titel: ['Schreib', 'mir'],         // zwei Teile: der zweite erscheint kursiv in Bordeaux
    emailLabel: 'E-Mail',
    email: 'name@beispiel.ch',         // Platzhalter: eigene Adresse eintragen
    links: [
      /* label = Name, info = Adresse oder Benutzername, url = Link (leer lassen = nur Text) */
      { label:'Instagram', info:'@dein.name', url:'' },
      { label:'Behance', info:'behance.net/dein-name', url:'' },
      { label:'LinkedIn', info:'in/dein-name', url:'' }
    ],
    stempel: 'PORTFOLIO · ISABELLE DÖRIG · 2024–2026 · ',   // Text rund um den Stempel
    stempelMitte: 'I.D.'
  },

  /* ---------- 8  FOOTER ---------- */
  footer: {
    seite: 'Seite',                    // davor steht «Seite 03» usw., die Zahl wird automatisch gesetzt
    copyright: '© Isabelle Dörig 2024–2026'
  },

  /* ---------- 9  KLEINE BESCHRIFTUNGEN ---------- */
  beschriftungen: {
    seitenKuerzel: 'S.',               // Seitenzahl in den Laschen: S.03
    zurueck: '← Alle Arbeiten',
    nr: 'Nr.',
    jahr: 'Jahr',
    kategorie: 'Kategorie',
    technik: 'Technik',
    naechste: 'Nächste Arbeit, Seite',
    kopieren: 'Adresse kopieren',
    kopiert: 'Kopiert',
    markiert: 'Adresse markiert',
    platzhalter: 'Platzhalter'         // Hinweis in der Ecke von Platzhalterbildern
  }
};
