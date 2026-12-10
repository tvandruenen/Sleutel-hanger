export interface ToolRef {
  id:
    | 'select'
    | 'eraser'
    | 'line'
    | 'rectangle'
    | 'circle'
    | 'push_pull'
    | 'tape_measure'
    | 'orbit'
    | 'pan'
    | 'zoom'
    | 'text3d'
    | 'arc'
    | 'offset';
  englishName: string;
  shortcut: string;
  dutchSummary: string;
  keychainUse: string;
}

export interface ShapeGuide {
  id: 'rechthoek' | 'ronde_hoeken' | 'cirkel' | 'eigen_figuur';
  label: string;
  toolLabel: string;
  steps: string[];
  tip: string;
}

export interface TopDesignGuide {
  id: 'letters' | 'symbool' | 'randje';
  label: string;
  toolLabel: string;
  steps: string[];
}

export interface BadgeInfo {
  id: string;
  title: string;
  description: string;
  phase: number;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

export interface DesignIdea {
  id: string;
  title: string;
  example: string;
  tip: string;
}

export interface LessonStep {
  id: number;
  phase: number;
  phaseTitle: string;
  title: string;
  shortGoal: string;
  diceCallback?: string;
  instructions: string[];
  warningNote?: string;
  checkLabel: string;
  helpTitle: string;
  helpTips: string[];
  illustration:
    | 'template'
    | 'toolbars'
    | 'dice_tools'
    | 'base_shape'
    | 'thickness'
    | 'own_design'
    | 'ring_hole'
    | 'printer_color'
    | 'save_file'
    | 'final_check';
  badgeUnlock?: BadgeInfo;
  kind: 'standard' | 'recall_quiz' | 'design_ideas' | 'top_design_guides' | 'filename_quiz' | 'final_checklist';
}

export const SKETCHUP_TOOLS: ToolRef[] = [
  {
    id: 'rectangle',
    englishName: 'Rectangle',
    shortcut: 'R',
    dutchSummary: 'Snel een vierkant of rechthoek tekenen.',
    keychainUse: 'Handig voor een rechthoekig plaatje.',
  },
  {
    id: 'circle',
    englishName: 'Circle',
    shortcut: 'C',
    dutchSummary: 'Een cirkel tekenen vanuit het midden (je typt de straal).',
    keychainUse: 'Voor een ronde vorm of het gaatje voor de sleutelring.',
  },
  {
    id: 'line',
    englishName: 'Line',
    shortcut: 'L',
    dutchSummary: 'Rechte lijnen tekenen. Sluit de vorm helemaal!',
    keychainUse: 'Voor een eigen vorm zoals een ster, hart of huisje.',
  },
  {
    id: 'arc',
    englishName: '2 Point Arc',
    shortcut: 'A',
    dutchSummary: 'Een gebogen lijn of rond hoekje tekenen tussen twee punten.',
    keychainUse: 'Maakt scherpe hoeken van je sleutelhanger mooi rond.',
  },
  {
    id: 'offset',
    englishName: 'Offset',
    shortcut: 'F',
    dutchSummary: 'Een vorm iets kleiner of groter kopiëren aan de binnen- of buitenkant.',
    keychainUse: 'Superhandig voor een net randje om je sleutelhanger.',
  },
  {
    id: 'push_pull',
    englishName: 'Push/Pull',
    shortcut: 'P',
    dutchSummary: 'Een vlak omhoog trekken of naar binnen duwen (3D).',
    keychainUse: 'Geeft je sleutelhanger dikte en duwt het gaatje erdoor.',
  },
  {
    id: 'tape_measure',
    englishName: 'Tape Measure',
    shortcut: 'T',
    dutchSummary: 'Meten en stippel-hulplijnen trekken vanaf een rand.',
    keychainUse: 'Helpt om letters of het gaatje netjes recht te zetten.',
  },
  {
    id: 'eraser',
    englishName: 'Eraser',
    shortcut: 'E',
    dutchSummary: 'Losse lijnen of hulplijnen weggummen.',
    keychainUse: 'Fout lijntje, hoekje of hulplijn wegwerken.',
  },
  {
    id: 'select',
    englishName: 'Select',
    shortcut: 'Spatie',
    dutchSummary: 'Lijnen of vlakken aanwijzen.',
    keychainUse: 'Iets aanklikken voordat je het weghaalt of aanpast.',
  },
  {
    id: 'orbit',
    englishName: 'Orbit',
    shortcut: 'O / scrollwiel',
    dutchSummary: 'Rondom je 3D-tekening draaien.',
    keychainUse: 'Checken of je gaatje echt door de onderkant heen gaat.',
  },
  {
    id: 'pan',
    englishName: 'Pan',
    shortcut: 'H / Shift+wiel',
    dutchSummary: 'Het beeld opzij schuiven zonder te draaien.',
    keychainUse: 'Je tekening weer in het midden zetten.',
  },
  {
    id: 'zoom',
    englishName: 'Zoom',
    shortcut: 'Z / scrollen',
    dutchSummary: 'Dichterbij halen of verder uitzoomen.',
    keychainUse: 'Inzoomen op kleine letters of het sleutelring-gaatje.',
  },
  {
    id: 'text3d',
    englishName: '3D Text',
    shortcut: 'Knop A',
    dutchSummary: 'Kant-en-klare 3D-letters op je vlak zetten.',
    keychainUse: 'Snel je naam of initialen op je sleutelhanger zetten.',
  },
];

export const SHAPE_GUIDES: ShapeGuide[] = [
  {
    id: 'rechthoek',
    label: 'Rechthoek',
    toolLabel: 'Rectangle (R)',
    steps: [
      'Klik op Rectangle (R).',
      'Klik 1 keer voor de eerste hoek.',
      'Beweeg je muis schuin weg en klik nog een keer.',
    ],
    tip: 'Wil je een exacte maat? Typ de maat meteen na de eerste klik en druk op Enter (net als bij de dobbelsteen).',
  },
  {
    id: 'ronde_hoeken',
    label: 'Ronde hoeken',
    toolLabel: '2 Point Arc (A) + Eraser (E)',
    steps: [
      'Teken eerst een gewone rechthoek.',
      'Kies 2 Point Arc (A), klik op de twee zijden bij een hoek en buig naar buiten (kleur wordt paars/cyaan).',
      'Gum de oude scherpe hoekpunten weg met Eraser (E).',
    ],
    tip: 'Ronde hoeken prikken minder snel in je broekzak of tas!',
  },
  {
    id: 'cirkel',
    label: 'Cirkel / Ovaal',
    toolLabel: 'Circle (C)',
    steps: [
      'Klik op Circle (C).',
      'Klik in het midden waar je sleutelhanger moet komen.',
      'Beweeg naar buiten en klik om de grootte te kiezen.',
    ],
    tip: 'Op een cirkel past bijvoorbeeld een mooi logo, smiley of één grote voorletter.',
  },
  {
    id: 'eigen_figuur',
    label: 'Eigen vorm',
    toolLabel: 'Line (L)',
    steps: [
      'Kies Line (L) en klik van punt naar punt (bijv. voor een ster, hart, schild of huisje).',
      'Maak het rondje af door precies op het eerste groene punt (Endpoint) te klikken.',
      'Wordt het midden gekleurd? Dan is je vorm gesloten!',
    ],
    tip: 'Lukt een bocht niet meteen? Met rechte lijnen lukt een hart, ster of bliksem ook heel goed!',
  },
];

export const TOP_DESIGN_GUIDES: TopDesignGuide[] = [
  {
    id: 'letters',
    label: 'Naam / Letters',
    toolLabel: '3D Text (knop A)',
    steps: [
      'Klik in Large Tool Set op 3D Text (het A-icoon).',
      'Typ jouw naam of initialen en klik op Place.',
      'Klik midden op de bovenkant van je sleutelhanger.',
    ],
  },
  {
    id: 'symbool',
    label: 'Symbool / Figuur',
    toolLabel: 'Line (L) / Circle (C) + Push/Pull (P)',
    steps: [
      'Teken op de bovenkant een ster, hart, bal of strepen.',
      'Zorg dat het symbool helemaal op het vlak ligt en dicht is.',
      'Trek het met Push/Pull (P) een stukje omhoog of duw het juist een beetje naar binnen.',
    ],
  },
  {
    id: 'randje',
    label: 'Mooi randje',
    toolLabel: 'Offset (F) + Push/Pull (P)',
    steps: [
      'Klik op Offset (F) en klik op het bovenvlak.',
      'Beweeg je muis iets naar binnen en klik opnieuw.',
      'Trek de buitenrand met Push/Pull (P) iets omhoog voor een lijstje!',
    ],
  },
];

export const BADGES: BadgeInfo[] = [
  {
    id: 'badge-start',
    title: 'Goede Start',
    description: 'Architectural Millimeters gekozen',
    phase: 1,
  },
  {
    id: 'badge-toolbars',
    title: 'Werkbalk-Chef',
    description: 'Large Tool Set en Views aangezet',
    phase: 2,
  },
  {
    id: 'badge-recall',
    title: 'Dobbelsteen-Kenner',
    description: 'Voorkennis opgehaald',
    phase: 3,
  },
  {
    id: 'badge-design',
    title: '3D Ontwerper',
    description: 'Vorm, dikte, ontwerp en gaatje gemaakt',
    phase: 4,
  },
  {
    id: 'badge-color',
    title: 'Kleurkiezer',
    description: 'Printkleur bij de 3D-printers gekozen',
    phase: 5,
  },
  {
    id: 'badge-save',
    title: 'Naam-Expert',
    description: 'Bestand juist opgeslagen (.skp)',
    phase: 6,
  },
  {
    id: 'badge-ready',
    title: 'Printer-Klaar',
    description: 'Alle 5 eindcontroles afgevinkt',
    phase: 7,
  },
];

export const RECALL_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-shape',
    prompt: '1. Hoe teken je snel een plat vierkant of rondje?',
    options: [
      {
        id: 'a',
        label: 'Rectangle (R) of Circle (C)',
        isCorrect: true,
        feedback: 'Klopt! Daarmee begon je bij de dobbelsteen ook.',
      },
      {
        id: 'b',
        label: 'Eraser (E)',
        isCorrect: false,
        feedback: 'Bijna! Met Eraser gum je lijnen weg. Probeer nog een keer.',
      },
      {
        id: 'c',
        label: 'Orbit (O)',
        isCorrect: false,
        feedback: 'Niet erg! Met Orbit draai je het beeld. Welke knop tekent een vorm?',
      },
    ],
  },
  {
    id: 'q-3d',
    prompt: '2. Welke knop maakt een plat vlak 3D (geeft het dikte)?',
    options: [
      {
        id: 'a',
        label: 'Tape Measure (T)',
        isCorrect: false,
        feedback: 'Met Tape Measure zet je hulplijnen. Welke knop trekt een vlak omhoog?',
      },
      {
        id: 'b',
        label: 'Push/Pull (P)',
        isCorrect: true,
        feedback: 'Ja! Precies zoals je van het vierkant een kubus maakte.',
      },
      {
        id: 'c',
        label: 'Zoom (Z)',
        isCorrect: false,
        feedback: 'Met Zoom haal je het beeld dichterbij. Probeer de andere knop!',
      },
    ],
  },
  {
    id: 'q-orbit',
    prompt: '3. Hoe kijk je ook aan de onderkant van je ontwerp?',
    options: [
      {
        id: 'a',
        label: 'Line (L)',
        isCorrect: false,
        feedback: 'Met Line teken je rechte lijnen. Welke knop draait rondom je model?',
      },
      {
        id: 'b',
        label: 'Select (Spatie)',
        isCorrect: false,
        feedback: 'Met Select wijs je iets aan. Kijk nog even bij de kijk-knoppen!',
      },
      {
        id: 'c',
        label: 'Orbit (scrollwiel ingedrukt)',
        isCorrect: true,
        feedback: 'Helemaal goed! Zo controleer je straks ook het gaatje.',
      },
    ],
  },
];

export const DESIGN_IDEAS: DesignIdea[] = [
  {
    id: 'naam',
    title: 'Naam of initialen',
    example: 'Een plaatje met jouw naam of letters.',
    tip: 'Handig met Rectangle + 3D Text of Line.',
  },
  {
    id: 'symbool',
    title: 'Een symbool',
    example: 'Een hart, ster, bliksem, schild of game-icoon.',
    tip: 'Teken de buitenkant eerst met Line of Circle.',
  },
  {
    id: 'eigen',
    title: 'Eigen figuur',
    example: 'Een huisje, dier, wolk of iets wat jij leuk vindt.',
    tip: 'Zorg dat alle lijnen goed aan elkaar vastzitten!',
  },
];

export const FILENAME_QUIZ: QuizQuestion = {
  id: 'q-filename',
  prompt: 'Welke bestandsnaam is precies goed?',
  options: [
    {
      id: 'fn1',
      label: 'mijn sleutelhanger.skp',
      isCorrect: false,
      feedback: 'Oeps! Hier staan je naam en de printkleur nog niet in.',
    },
    {
      id: 'fn2',
      label: 'sleutelhanger_sam_blauw.skp',
      isCorrect: true,
      feedback: 'Top! Eerst sleutelhanger, dan naam, dan kleur, met _ ertussen.',
    },
    {
      id: 'fn3',
      label: 'sam_blauw.skp',
      isCorrect: false,
      feedback: 'Bijna goed! Vergeet het woord sleutelhanger_ vooraan niet.',
    },
  ],
};

export const FINAL_CHECKLIST_ITEMS = [
  {
    id: 'fc1',
    label: 'Heb ik een eigen ontwerp gemaakt?',
    hint: 'Iets leuks dat jij zelf hebt gekozen of verzonnen.',
  },
  {
    id: 'fc2',
    label: 'Heeft mijn sleutelhanger dikte en een gaatje?',
    hint: 'Stevig genoeg voor de printer en een open gat voor de ring.',
  },
  {
    id: 'fc3',
    label: 'Heb ik een beschikbare kleur gekozen?',
    hint: 'Eén kleur die echt bij de 3D-printers ligt.',
  },
  {
    id: 'fc4',
    label: 'Heeft mijn bestand de juiste naam?',
    hint: 'sleutelhanger_naam_kleur.skp (bijv. sleutelhanger_sam_blauw.skp).',
  },
  {
    id: 'fc5',
    label: 'Heb ik mijn ontwerp aan de docent laten zien?',
    hint: 'Even samen controleren voordat hij geprint mag worden.',
  },
];

export const LESSON_STEPS: LessonStep[] = [
  {
    id: 1,
    phase: 1,
    phaseTitle: 'Start SketchUp',
    title: 'Kies Architectural Millimeters',
    shortGoal: 'Open SketchUp 2026 en start met de juiste maat-template.',
    diceCallback: 'Net als bij de dobbelsteen begin je altijd in millimeters.',
    instructions: [
      'Open SketchUp 2026 op je laptop.',
      'Klik in het startscherm op Architectural Millimeters.',
      'Kijk rechtsonder: daar zie je straks “mm” staan.',
    ],
    checkLabel: 'Ik heb SketchUp 2026 geopend met Architectural Millimeters.',
    helpTitle: 'Zie je geen startscherm?',
    helpTips: [
      'Klik linksboven op File → New from Template...',
      'Kies daar Architectural Millimeters.',
      'Zet dit lesvenster op de ene helft van je scherm en SketchUp op de andere helft.',
    ],
    illustration: 'template',
    badgeUnlock: BADGES[0],
    kind: 'standard',
  },
  {
    id: 2,
    phase: 2,
    phaseTitle: 'Werkbalken',
    title: 'Zet Large Tool Set en Views aan',
    shortGoal: 'Zorg dat alle teken- en kijkknoppen meteen klaarstaan.',
    diceCallback: 'Deze werkbalken gebruikte je bij de dobbelsteen ook.',
    instructions: [
      'Klik bovenin het menu op View → Toolbars...',
      'Zet een vinkje bij Large Tool Set.',
      'Zet ook een vinkje bij Views en klik op Close.',
    ],
    checkLabel: 'Large Tool Set en Views staan aan op mijn scherm.',
    helpTitle: 'Staat Views niet in het lijstje?',
    helpTips: [
      'Geen probleem! Per SketchUp-versie verschilt het menu soms een klein beetje.',
      'Je vindt de aanzichten (zoals Top en Front) ook bovenin via Camera → Standard Views.',
      'Large Tool Set staat altijd in View → Toolbars...',
    ],
    illustration: 'toolbars',
    badgeUnlock: BADGES[1],
    kind: 'standard',
  },
  {
    id: 3,
    phase: 3,
    phaseTitle: 'Voorkennis',
    title: 'Even terug naar de dobbelsteen',
    shortGoal: 'Kies de 3 knoppen die je bij de dobbelsteen ook gebruikte.',
    diceCallback: 'Je weet al meer dan je denkt!',
    instructions: [
      'Beantwoord de 3 korte vragen hieronder.',
      'Twijfel je? Probeer gerust opnieuw of open Hulp nodig?.',
    ],
    checkLabel: 'Ik weet weer welke knoppen ik ga gebruiken.',
    helpTitle: 'Korte spiekbrief van de dobbelsteen',
    helpTips: [
      'Rectangle (R), Circle (C) en Line (L): platte vormen tekenen.',
      'Push/Pull (P): een vlak 3D maken (dikte geven).',
      'Tape Measure (T): rechte hulplijnen trekken.',
      'Orbit (scrollwiel): rond je model draaien.',
    ],
    illustration: 'dice_tools',
    badgeUnlock: BADGES[2],
    kind: 'recall_quiz',
  },
  {
    id: 4,
    phase: 4,
    phaseTitle: 'Ontwerpen · 1/4',
    title: 'Kies je idee en teken de basisvorm',
    shortGoal: 'Kies een richting en teken eerst de platte ondervorm.',
    diceCallback: 'Dit heb je bij de dobbelsteen ook gedaan: eerst plat, dan pas 3D!',
    instructions: [
      'Kies hieronder een idee (of verzin iets helemaal eigens).',
      'Teken de platte basisvorm met Rectangle (R), Circle (C) of Line (L).',
      'Zorg dat alle lijnen aan elkaar zitten, zodat het vlak gevuld is.',
    ],
    checkLabel: 'Mijn platte basisvorm is getekend en helemaal dicht.',
    helpTitle: 'Blijft je vorm leeg (geen kleur in het midden)?',
    helpTips: [
      'Dan zit er nog ergens een klein kiertje tussen twee lijnen.',
      'Teken het open stukje dicht met Line (L).',
      'Foutje? Druk meteen op Ctrl + Z (Undo) of gebruik Eraser (E).',
      'Tip: klik in Views op Top (het huisje van bovenaf), dan teken je lekker recht!',
    ],
    illustration: 'base_shape',
    kind: 'design_ideas',
  },
  {
    id: 5,
    phase: 4,
    phaseTitle: 'Ontwerpen · 2/4',
    title: 'Geef je sleutelhanger dikte',
    shortGoal: 'Trek je platte vorm omhoog met Push/Pull (P).',
    diceCallback: 'Net zoals je bij de dobbelsteen van een vierkant een kubus maakte!',
    instructions: [
      'Klik op Push/Pull (sneltoets P).',
      'Klik op je platte vlak en trek hem omhoog.',
      'Maak hem dik genoeg, zodat de sleutelhanger stevig is om te printen.',
    ],
    warningNote: 'Maak hem niet papierdun, want dan kan hij straks afbreken.',
    checkLabel: 'Mijn sleutelhanger is nu 3D en stevig genoeg.',
    helpTitle: 'Wil het vlak niet omhoog komen?',
    helpTips: [
      'Check of je vorm helemaal gesloten is (gevuld met kleur).',
      'Klik midden op het vlak, niet op een randlijn.',
      'Draai met Orbit (scrollwiel ingedrukt) om de dikte goed te zien.',
      'Twijfel je of hij stevig genoeg is? Laat hem aan de docent zien!',
    ],
    illustration: 'thickness',
    kind: 'standard',
  },
  {
    id: 6,
    phase: 4,
    phaseTitle: 'Ontwerpen · 3/4',
    title: 'Voeg je eigen ontwerp toe',
    shortGoal: 'Maak de sleutelhanger persoonlijk met letters of een figuur.',
    diceCallback: 'Net als bij de stippen van de dobbelsteen teken je eerst op het vlak en gebruik je daarna Push/Pull.',
    instructions: [
      'Teken op de bovenkant jouw naam, initialen, een symbool of randje.',
      'Kies hieronder hoe je dat wilt aanpakken (met 3D Text, Line/Circle of Offset).',
      'Geef het ontwerp met Push/Pull (P) een beetje reliëf (omhoog of naar binnen).',
    ],
    warningNote: 'Zorg dat losse stukjes niet te dun zijn en goed vastzitten aan de basis.',
    checkLabel: 'Mijn eigen ontwerp zit netjes op de sleutelhanger.',
    helpTitle: 'Tips voor letters en symbolen',
    helpTips: [
      'Voor strakke plekken: zet rechte stippellijnen met Tape Measure (T), net als bij de dobbelsteen.',
      'Wil je snel letters? Zoek in Large Tool Set de knop 3D Text (A).',
      'Klaar met hulplijnen? Gum ze weg met Eraser (E) of Edit → Delete Guides.',
    ],
    illustration: 'own_design',
    kind: 'top_design_guides',
  },
  {
    id: 7,
    phase: 4,
    phaseTitle: 'Ontwerpen · 4/4',
    title: 'Maak een gaatje voor de sleutelring',
    shortGoal: 'Teken een cirkel en duw die helemaal door je sleutelhanger heen.',
    diceCallback: 'Let op: bij Circle typ je de straal, net als bij de dobbelsteen-stippen!',
    instructions: [
      'Teken met Circle (C) een rondje op de plek voor de sleutelring.',
      'Blijf een stukje van de buitenrand af, zodat het randje stevig blijft.',
      'Duw het rondje met Push/Pull (P) helemaal naar beneden tot het gat open is.',
    ],
    warningNote: 'Twijfel je of het gaatje goed zit of je ontwerp stevig genoeg is? Laat het aan de docent zien!',
    checkLabel: 'Het gaatje loopt helemaal door de sleutelhanger heen.',
    helpTitle: 'Zit het gaatje nog dicht aan de onderkant?',
    helpTips: [
      'Draai met Orbit naar de onderkant om te controleren of je erdoorheen kijkt.',
      'Zit er nog een dun vliesje? Duw nog eens met Push/Pull precies tot de onderkant (On Face).',
      'Of klik het vliesje aan met Select (Spatie) en druk op Delete.',
      'Te dicht bij de rand getekend? Ctrl + Z en iets meer naar binnen tekenen.',
    ],
    illustration: 'ring_hole',
    badgeUnlock: BADGES[3],
    kind: 'standard',
  },
  {
    id: 8,
    phase: 5,
    phaseTitle: 'Kleur kiezen',
    title: 'Kies één beschikbare printkleur',
    shortGoal: 'Loop naar de 3D-printers en kies een kleur die er vandaag ligt.',
    instructions: [
      'Loop even naar de 3D-printers in het lokaal.',
      'Kijk welke rollen (kleuren) er beschikbaar zijn.',
      'Kies één kleur voor jouw sleutelhanger.',
    ],
    warningNote: 'De beschikbare kleuren kunnen per dag veranderen. Kijk dus echt bij de printers!',
    checkLabel: 'Ik heb bij de 3D-printers één beschikbare kleur gekozen.',
    helpTitle: 'Weet je niet welke kleur je mag kiezen?',
    helpTips: [
      'Vraag de docent welke rollen gebruikt worden voor jullie klas.',
      'Onthoud de naam van jouw gekozen kleur (bijvoorbeeld blauw, rood of zwart) voor de volgende stap!',
    ],
    illustration: 'printer_color',
    badgeUnlock: BADGES[4],
    kind: 'standard',
  },
  {
    id: 9,
    phase: 6,
    phaseTitle: 'Opslaan',
    title: 'Sla op als sleutelhanger_naam_kleur',
    shortGoal: 'Geef je bestand de juiste naam, zodat het geprint kan worden.',
    diceCallback: 'Bestanden opslaan als .skp ken je al van de dobbelsteen!',
    instructions: [
      'Klik in SketchUp op File → Save As...',
      'Kies de map die je docent heeft aangewezen.',
      'Typ als naam: sleutelhanger_naam_kleur (voorbeeld: sleutelhanger_sam_blauw.skp).',
    ],
    checkLabel: 'Mijn bestand is opgeslagen als sleutelhanger_naam_kleur.skp.',
    helpTitle: 'Hulp bij het opslaan',
    helpTips: [
      'SketchUp zet .skp er zelf achter. Typ dus: sleutelhanger_jouwnaam_jouwkleur',
      'Gebruik een laag streepje _ (Shift + minteken) tussen de woorden.',
      'Gebruik het liefst alleen kleine letters en geen spaties.',
    ],
    illustration: 'save_file',
    badgeUnlock: BADGES[5],
    kind: 'filename_quiz',
  },
  {
    id: 10,
    phase: 7,
    phaseTitle: 'Eindcontrole',
    title: 'Laatste check voor de 3D-printer',
    shortGoal: 'Controleer alle 5 punten voordat je klaar bent.',
    instructions: [
      'Vink elk punt pas aan als het echt klopt in jouw SketchUp-bestand.',
      'Mis je nog iets? Gebruik Vorige om terug te gaan.',
    ],
    checkLabel: 'Alle 5 punten zijn gecontroleerd!',
    helpTitle: 'Hulp nodig bij een controlepunt?',
    helpTips: [
      'Gebruik Orbit (scrollwiel) om nog één keer rondom je sleutelhanger te kijken.',
      'Check of er geen zwevende onderdelen naast je sleutelhanger staan.',
      'Laat je scherm aan je docent zien voor het laatste akkoord.',
    ],
    illustration: 'final_check',
    badgeUnlock: BADGES[6],
    kind: 'final_checklist',
  },
];
