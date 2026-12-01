/* The projects this store lists.
 *
 * Copy is not invented: Bible Assistant's comes from its actual Play Store
 * listing (resources/store/listing-{de-DE,en-US}.md), the two games' from their
 * READMEs and their own UI strings, Arche Radio's from its station page
 * (app/src/content/legal.ts) and UI strings, herde's from its README, Faith
 * Invaders' from its store listing (store/texts.json). The
 * mockup's placeholder text described different apps than the ones that
 * exist — see README.md, "Where the copy comes from".
 *
 * Add an entry here and it appears in the right grid with a detail page; there
 * is nothing else to register. */

export type Kind = 'app' | 'game' | 'project'
export type Lang = 'de' | 'en'

/** The order the kinds are shown in — the home page's sections and the strip
 *  of other entries under a detail page. Projects last: apps and games are
 *  what most visitors come for. */
export const KINDS: readonly Kind[] = ['app', 'game', 'project']

/** PolyForm Noncommercial 1.0.0 for apps and games; Apache 2.0 for projects,
 *  which others build products of their own on, and for Faith Invaders, which
 *  is built to be embedded in other apps; or closed source with no public
 *  licence. */
export type Licence = 'polyform-nc' | 'apache-2.0' | 'proprietary'

/** The licence texts themselves. No trailing slash on either: both sites 404
 *  on the slashed form. */
export const POLYFORM_NC_URL = 'https://polyformproject.org/licenses/noncommercial/1.0.0'
export const APACHE_2_URL = 'https://www.apache.org/licenses/LICENSE-2.0'

export interface Localised {
  name: string
  badge: string
  tagline: string
  body: string
  features: string[]
  verse: string
  verseRef: string
  /** Rendered as a definition list in the detail sidebar. */
  meta: ReadonlyArray<readonly [string, string]>
  /** Absolute URLs under /media/shots. Omit for entries with no screenshots. */
  shots?: string[]
}

export interface Entry {
  id: string
  kind: Kind
  /** CSS gradient behind the icon on the card and the detail hero. */
  art: string
  icon: string
  licence: Licence
  github?: string
  /** Installable web app. */
  web?: string
  /** Public Google Play listing. */
  play?: string
  /** The card's foot line, where the store-wide one does not fit: a project
   *  is not installed from here, so "Android · Web (PWA)" would be untrue. */
  platforms?: string
  /** Announced but not yet reachable — renders as a dimmed card with no link. */
  soon?: boolean
  /** Screenshot orientation. Walk in the Spirit is landscape-locked, so a
   *  portrait frame would letterbox it into a thin band. Defaults to portrait. */
  shotAspect?: 'portrait' | 'landscape'
  de: Localised
  en: Localised
}

/* The ground each icon stands on.
 *
 * These were tuned when the icons were flat gold marks on near-black, so they
 * could afford to be the bright thing on the card. The real app icons are
 * full illustrations with their own light in them, and against the old
 * gradients they either clashed (Bible Quiz's blue on magenta) or sank
 * (Walk in the Spirit's green on green). Each keeps its hue — the cards still
 * read as different things — but darker and less saturated, so the icon
 * is now the brightest element rather than competing with the card.
 *
 * Arche Radio's is the one warm ground: its icon is a navy tile, and on any of
 * the blues it would sink into the card. The ark's timber keeps it a tile.
 *
 * herde's icon is a navy tile too, so it stands on olive: a pasture for the
 * flock, and yellower than Walk in the Spirit's green, which leans blue.
 *
 * Faith Invaders' icon is a night-sky tile, indigo like Bible Assistant's
 * ground, so it stands on gold instead: the armour of light, and the gold the
 * game draws its Dove's outline in. Yellower than the ark's timber. */
const ART = {
  bible: 'linear-gradient(150deg,#232c54 0%,#3a4680 55%,#6a5b92 100%)',
  spirit: 'linear-gradient(150deg,#102a25 0%,#1c4437 55%,#2c5a44 100%)',
  quiz: 'linear-gradient(150deg,#2a1020 0%,#4a1c33 55%,#6b2d44 100%)',
  expanse: 'linear-gradient(150deg,#142631 0%,#213e4b 55%,#325566 100%)',
  arche: 'linear-gradient(150deg,#2a1a0e 0%,#4a2f1a 55%,#6b4527 100%)',
  herde: 'linear-gradient(150deg,#1a1f12 0%,#2f3a20 55%,#4a5a32 100%)',
  invaders: 'linear-gradient(150deg,#2a220c 0%,#4a3c16 55%,#6e5a24 100%)',
} as const

const shots = (id: string, lang: Lang, n: number): string[] =>
  Array.from({ length: n }, (_, i) => `/media/shots/${id}/${lang}/${i + 1}.webp`)

export const ENTRIES: Entry[] = [
  {
    id: 'bible-assistant',
    kind: 'app',
    art: ART.bible,
    icon: '/media/icons/bible-assistant.webp',
    licence: 'polyform-nc',
    github: 'https://github.com/schaefchens/bible-assistant',
    web: 'https://bibleassistant.apps.schaefchens.de/?install=1',
    play: 'https://play.google.com/store/apps/details?id=de.schaefchens.apps.bibleassistant',
    de: {
      name: 'Bible Assistant',
      badge: 'App',
      tagline: 'Bibel hören, lesen, behalten und teilen — per Sprache gesteuert, auch offline.',
      body:
        'Du sagst, was du hören willst — „Lies Johannes 3,16“ oder „Erzähl mir die Geschichte ' +
        'vom verlorenen Sohn“ — und der Abschnitt wird laut gelesen, Wort für Wort mitmarkiert. ' +
        'Und wenn du lieber selbst liest: Es ist genauso eine ruhige, schön gesetzte Lese-Bibel.',
      features: [
        'Stelle ansagen oder eintippen — vorgelesen und Wort für Wort mitmarkiert',
        'Freihändig-Modus mit fünf riesigen Flächen — für Autofahrt, Küche und Spaziergang',
        'Fragen in eigenen Worten statt Stellen auswendig kennen',
        'Karten und Tafeln, um Verse zu behalten und nach Thema zu ordnen',
        'Lesepläne Tag für Tag — selbst angelegt oder auf Zuruf erstellt',
        'Regale für eigene Texte, geteilt per Code oder Link mit denen, die du einlädst',
        'Vier Übersetzungen, der Bibeltext liegt offline auf dem Gerät',
        'Kein Konto: Alles bleibt auf dem Gerät, zwölf Wörter erst für die Synchronisation',
      ],
      verse: 'Dein Wort ist meines Fußes Leuchte und ein Licht auf meinem Wege.',
      verseRef: 'Psalm 119,105',
      meta: [
        ['Kategorie', 'Bibel & Studium'],
        ['Plattformen', 'Android · Web'],
        ['Preis', 'Kostenlos'],
        ['Sprachen', 'Deutsch, Englisch'],
        ['Übersetzungen', '4'],
        ['Offline', 'Lesen, Karten, Lesepläne'],
        ['Konto', 'Nicht nötig'],
      ],
      shots: shots('bible-assistant', 'de', 8),
    },
    en: {
      name: 'Bible Assistant',
      badge: 'App',
      tagline: 'Hear, read, keep and share the Bible — voice-driven, hands-free, offline.',
      body:
        'Say what you want to hear — “Read John 3:16” or “Tell me the story of the lost son” — ' +
        'and the passage is read aloud, every word highlighted as it goes. And when you would ' +
        'rather read for yourself, it is just as much a quiet, well-set reading Bible.',
      features: [
        'Say a passage, or type it — read aloud, every word highlighted as it goes',
        'Hands-free mode with five enormous zones — for the car, the kitchen, a walk',
        'Ask in your own words instead of knowing the reference',
        'Cards and boards, to keep verses and group them by theme',
        'Reading plans day by day — built yourself, or made for you on request',
        'Shelves for your own writing, shared by code or link with the people you invite',
        'Four translations, with the Bible text held offline on the device',
        'No account: everything stays on the device, and twelve words come only with sync',
      ],
      verse: 'Your word is a lamp to my feet and a light to my path.',
      verseRef: 'Psalm 119:105',
      meta: [
        ['Category', 'Bible & study'],
        ['Platforms', 'Android · Web'],
        ['Price', 'Free'],
        ['Languages', 'German, English'],
        ['Translations', '4'],
        ['Offline', 'Reading, cards, plans'],
        ['Account', 'Not required'],
      ],
      shots: shots('bible-assistant', 'en', 8),
    },
  },

  {
    id: 'arche-radio',
    kind: 'app',
    art: ART.arche,
    icon: '/media/icons/arche-radio.webp',
    licence: 'polyform-nc',
    github: 'https://github.com/schaefchens/radio-app',
    web: 'https://radio.schaefchens.de/?install=1',
    de: {
      name: 'Arche Radio',
      badge: 'App',
      tagline: 'Christliches Community-Radio: ein Programm, viele Nationen, eine Familie.',
      body:
        'Alle, die einschalten, hören im selben Moment denselben Song, dasselbe Gebet und ' +
        'dieselbe Geschichte — egal, wo auf der Welt sie gerade sind. Zwischen den Lobpreis-Songs ' +
        'spricht Hope, eine KI, über das, was gerade läuft, über Liedwünsche und Gebetsanliegen — ' +
        'für alle in der eigenen Sprache, Deutsch oder Englisch. Arche Radio ist ein eigenständiges ' +
        'Projekt und hat trotz seines Namens nichts mit der Arche Gemeinde in Hamburg zu tun.',
      features: [
        'Lied wünschen: ein YouTube-Link, auf Wunsch mit Widmung',
        'Geschichte, Zeugnis oder Gruß als Sprachaufnahme einsenden',
        'Gebetsanliegen schicken — Hope betet auf Sendung dafür',
        'Gebetswand: die Anliegen anderer, ohne Namen, zum Mitbeten',
        'Gebetsstunden, in denen für die Anliegen der Stunde gebetet wird',
        'Community-Räume zum Schreiben mit anderen Hörerinnen und Hörern',
        'Kein Konto: auf Wunsch nehmen zwölf Wörter deine Identität auf ein anderes Gerät mit',
      ],
      shots: shots('arche-radio', 'de', 3),
      verse: "Siehe, wie fein und lieblich ist's, dass Brüder einträchtig beieinander wohnen!",
      verseRef: 'Psalm 133,1',
      meta: [
        ['Kategorie', 'Radio · Gemeinschaft'],
        ['Plattformen', 'Web'],
        ['Preis', 'Kostenlos'],
        ['Sprachen', 'Deutsch, Englisch'],
        ['Sendezeit', 'Rund um die Uhr'],
        ['Moderation', 'Hope, eine KI'],
        ['Konto', 'Nicht nötig'],
      ],
    },
    en: {
      name: 'Arche Radio',
      badge: 'App',
      tagline: 'Christian community radio: one program, many nations, one family.',
      body:
        'Everyone who tunes in hears the same song, the same prayer and the same story at the ' +
        'same moment — wherever in the world they are. Between the worship songs Hope, an AI, ' +
        'speaks about what is playing, about song requests and prayer requests — to each listener ' +
        'in their own language, English or German. Arche Radio is an independent project: despite ' +
        'its name, it has nothing to do with the Arche church (Arche Gemeinde) in Hamburg.',
      features: [
        'Request a song: a YouTube link, with a dedication if you like',
        'Send a story, a testimony or a greeting as a voice recording',
        'Send a prayer request — Hope prays for it on air',
        "A prayer wall of other listeners' requests, without names, to pray along",
        'Prayer hours, in which the requests of the hour are prayed for',
        'Community rooms to write with other listeners',
        'No account: twelve words take your identity to another device, if you like',
      ],
      shots: shots('arche-radio', 'en', 3),
      verse: 'Behold, how good and how pleasant it is for brethren to dwell together in unity!',
      verseRef: 'Psalm 133:1',
      meta: [
        ['Category', 'Radio · community'],
        ['Platforms', 'Web'],
        ['Price', 'Free'],
        ['Languages', 'German, English'],
        ['On air', 'Around the clock'],
        ['Host', 'Hope, an AI'],
        ['Account', 'Not required'],
      ],
    },
  },

  {
    id: 'expanse-horizons',
    kind: 'app',
    art: ART.expanse,
    icon: '/media/icons/expanse-horizons.webp',
    licence: 'proprietary',
    web: 'https://expanse.apps.schaefchens.de/?install=1',
    de: {
      name: 'Expanse Horizons',
      badge: 'App',
      tagline: 'Ein ruhiger Ort für kurze Gedanken und Eindrücke.',
      body:
        'Expanse Horizons ist ein Ort für kurze Eindrücke — aufschreiben, sammeln und lesen, ' +
        'was andere geteilt haben. Anders als die übrigen Anwendungen hier braucht Expanse ' +
        'ein Konto, weil Beiträge zwischen Geräten und Personen geteilt werden.',
      features: [
        'Kurze Eindrücke schreiben und teilen',
        'Ein eigener Feed und ein Bereich zum Entdecken',
        'Läuft im Browser, installierbar als App',
        'Konto erforderlich',
      ],
      shots: shots('expanse-horizons', 'de', 1),
      verse: 'Ein jeglicher sei gesinnt, wie Jesus Christus auch war.',
      verseRef: 'Philipper 2,5',
      meta: [
        ['Kategorie', 'Austausch'],
        ['Plattformen', 'Web'],
        ['Preis', 'Kostenlos'],
        ['Konto', 'Erforderlich'],
        ['Quellcode', 'Nicht veröffentlicht'],
      ],
    },
    en: {
      name: 'Expanse Horizons',
      badge: 'App',
      tagline: 'A quiet place for short thoughts and impressions.',
      body:
        'Expanse Horizons is a place for short impressions — write them down, collect them, ' +
        'and read what others have shared. Unlike the other applications here, Expanse needs ' +
        'an account, because posts are shared across devices and between people.',
      features: [
        'Write and share short impressions',
        'Your own feed, and a place to explore',
        'Runs in the browser, installable as an app',
        'Account required',
      ],
      shots: shots('expanse-horizons', 'en', 1),
      verse: 'Let this mind be in you, which was also in Christ Jesus.',
      verseRef: 'Philippians 2:5',
      meta: [
        ['Category', 'Sharing'],
        ['Platforms', 'Web'],
        ['Price', 'Free'],
        ['Account', 'Required'],
        ['Source', 'Not published'],
      ],
    },
  },

  {
    id: 'bible-quiz',
    kind: 'game',
    art: ART.quiz,
    icon: '/media/icons/bible-quiz.webp',
    licence: 'polyform-nc',
    github: 'https://github.com/schaefchens/bible-quiz',
    web: 'https://biblequiz.games.schaefchens.de/?install=1',
    de: {
      name: 'Bible Quiz',
      badge: 'Spiel',
      tagline: 'Wer wird Bibel-Millionär? Fünfzehn Fragen, fünf Joker, Himmels-Talente.',
      body:
        'Fünfzehn Fragen quer durch die Schrift, eine Gewinnleiter aus Himmels-Talenten und die ' +
        'Wahl, jederzeit auszusteigen und das Erspielte zu behalten. Zu jeder Antwort steht die ' +
        'Stelle, an der sie nachzulesen ist.',
      features: [
        'Fünfzehn Fragen bis zur Million',
        'Fünf Joker: 50:50, Publikum, Telefon, Gnade und Bibel',
        'Aussteigen und die erspielten Talente behalten',
        'Stellenangabe zu jeder Antwort — zum Nachlesen',
        'Eigene Quizze erstellen und veröffentlichen',
        'Deutsch und Englisch, offline spielbar',
      ],
      shots: shots('bible-quiz', 'de', 3),
      verse: 'Forschet in der Schrift; denn ihr meinet, ihr habt das ewige Leben darin.',
      verseRef: 'Johannes 5,39',
      meta: [
        ['Kategorie', 'Spiel · Wissen'],
        ['Plattformen', 'Web'],
        ['Preis', 'Kostenlos'],
        ['Sprachen', 'Deutsch, Englisch'],
        ['Runde', '15 Fragen'],
        ['Konto', 'Nicht nötig'],
      ],
    },
    en: {
      name: 'Bible Quiz',
      badge: 'Game',
      tagline: 'Who wants to be a Bible millionaire? Fifteen questions, five lifelines.',
      body:
        'Fifteen questions across the whole of scripture, a prize ladder counted in heavenly ' +
        'talents, and the choice to walk away at any point and keep what you have won. Every ' +
        'answer comes with the passage it came from.',
      features: [
        'Fifteen questions to the million',
        'Five lifelines: 50:50, ask the audience, phone a friend, grace and scripture',
        'Walk away and keep the talents you have won',
        'A scripture reference with every answer',
        'Build and publish your own quizzes',
        'German and English, playable offline',
      ],
      shots: shots('bible-quiz', 'en', 3),
      verse: 'You search the Scriptures, because you think that in them you have eternal life.',
      verseRef: 'John 5:39',
      meta: [
        ['Category', 'Game · knowledge'],
        ['Platforms', 'Web'],
        ['Price', 'Free'],
        ['Languages', 'German, English'],
        ['Round', '15 questions'],
        ['Account', 'Not required'],
      ],
    },
  },

  {
    id: 'walk-in-the-spirit',
    kind: 'game',
    art: ART.spirit,
    icon: '/media/icons/walk-in-the-spirit.webp',
    licence: 'polyform-nc',
    github: 'https://github.com/schaefchens/bible-game',
    web: 'https://walkinthespirit.games.schaefchens.de/?install=1',
    shotAspect: 'landscape',
    de: {
      name: 'Walk in the Spirit',
      badge: 'Spiel',
      tagline: 'Ein biblischer Karten-Roguelike über drei Wege, drei Helden und die Schrift.',
      body:
        'Drei Abenteuer, drei Heldenklassen und ein Deck, das mit jedem Weg wächst. ' +
        'Bibelvers-Karten verdienst du, indem du Lücken in echter Schrift füllst. Wie weit du ' +
        'kommst, hängt nicht allein davon ab, wie hart du zuschlägst — das Übrige findest du ' +
        'unterwegs heraus.',
      features: [
        'Drei Abenteuer: Am stillen Wasser, Die Straße nach Jericho, Das Tal Elah',
        'Drei Heldenklassen — Eiferer, Hirte, Kaufmann — je mit eigenem Startdeck',
        'Bibelvers-Karten, verdient durch das Füllen echter Schriftlücken',
        'Kartenkämpfe mit Deckbau, Beute und Aufstieg bis Stufe 99',
        'Koop für zwei bis drei Spieler',
        'Offline spielbar, der Fortschritt bleibt auf dem Gerät',
      ],
      shots: shots('walk-in-the-spirit', 'de', 2),
      verse: 'Wandelt im Geist, so werdet ihr die Lüste des Fleisches nicht vollbringen.',
      verseRef: 'Galater 5,16',
      meta: [
        ['Kategorie', 'Spiel · Roguelike'],
        ['Plattformen', 'Web'],
        ['Preis', 'Kostenlos'],
        ['Sprachen', 'Deutsch, Englisch'],
        ['Koop', '2–3 Spieler'],
        ['Konto', 'Nicht nötig'],
      ],
    },
    en: {
      name: 'Walk in the Spirit',
      badge: 'Game',
      tagline: 'A biblical card roguelike of three roads, three heroes and scripture.',
      body:
        'Three adventures, three hero classes, and a deck that grows with every road walked. ' +
        'Bible-verse cards are earned by filling gaps in real scripture. How far you get does ' +
        'not rest on how hard you hit alone — the rest you find out on the road.',
      features: [
        'Three adventures: Beside Still Waters, The Road to Jericho, The Valley of Elah',
        'Three hero classes — Zealot, Shepherd, Merchant — each with its own starter deck',
        'Bible-verse cards, earned by filling gaps in real scripture',
        'Card combat with deckbuilding, loot and levelling to 99',
        'Co-op for two to three players',
        'Playable offline, with progress kept on the device',
      ],
      shots: shots('walk-in-the-spirit', 'en', 2),
      verse: 'Walk in the Spirit, and ye shall not fulfil the lust of the flesh.',
      verseRef: 'Galatians 5:16',
      meta: [
        ['Category', 'Game · roguelike'],
        ['Platforms', 'Web'],
        ['Price', 'Free'],
        ['Languages', 'German, English'],
        ['Co-op', '2–3 players'],
        ['Account', 'Not required'],
      ],
    },
  },

  /* Apache 2.0 rather than PolyForm: the game is built to be embedded in other
   * React Native apps, which makes it a building block as much as a game. */
  {
    id: 'faith-invaders',
    kind: 'game',
    art: ART.invaders,
    icon: '/media/icons/faith-invaders.webp',
    licence: 'apache-2.0',
    github: 'https://github.com/schaefchens/faith-invaders-game',
    web: 'https://faithinvaders.games.schaefchens.de/?install=1',
    de: {
      name: 'Faith Invaders',
      badge: 'Spiel',
      tagline: 'Ein Bibel-Arcade-Shooter: Flieg die Taube und leg die Waffen des Lichts an.',
      body:
        'Flieg die Taube, ein Gefährt aus Licht, und dräng die Schatten zurück, die sich über ' +
        'den Nachthimmel legen. Jedes dunkle Wesen, das du triffst, wird nicht zerstört: Es wird ' +
        'erlöst und steigt als Licht empor. Fünf Kapitel von Bethlehem bis ins neue Jerusalem, ' +
        'sieben Bosse von Goliath bis zum Tier, und jede Welle beginnt mit einem Bibelvers.',
      features: [
        'Zwei Daumen-Sticks: links schieben zum Bewegen, rechts tippen zum Schießen, halten für den Glanzschuss',
        'Sieben Bosse in mehreren Phasen: Goliath, Apollyon, Pharaos Wagen, das große Bild, der Drache, Leviathan und das Tier',
        'Fünf Kapitel von der Nacht von Bethlehem bis ins neue Jerusalem, jedes mit eigenem Himmel und eigener Musik',
        'Talente sammeln und in der Rüstkammer die Waffenrüstung Gottes anlegen; vier Waffen zum Verbessern',
        'Die Schriftrolle der Weisheit fangen und ein Bibelquiz beantworten — für einen Segen',
        'Ein Bibelvers eröffnet jede Welle (Luther 1912 und King James)',
        'Deutsch und Englisch, offline spielbar, der Fortschritt bleibt auf dem Gerät',
      ],
      shots: shots('faith-invaders', 'de', 7),
      verse: 'So lasset uns ablegen die Werke der Finsternis und anlegen die Waffen des Lichts.',
      verseRef: 'Römer 13,12',
      meta: [
        ['Kategorie', 'Spiel · Arcade'],
        ['Plattformen', 'Web'],
        ['Preis', 'Kostenlos'],
        ['Sprachen', 'Deutsch, Englisch'],
        ['Kapitel', '5'],
        ['Bosse', '7'],
        ['Konto', 'Nicht nötig'],
      ],
    },
    en: {
      name: 'Faith Invaders',
      badge: 'Game',
      tagline: 'A Bible arcade shooter: fly the Dove and put on the armour of light.',
      body:
        'Fly the Dove, a vessel of light, and turn back the shadows that descend on the night ' +
        'sky. Every dark creature you hit is not destroyed: it is redeemed and rises as light. ' +
        'Five chapters from Bethlehem to New Jerusalem, seven bosses from Goliath to the Beast, ' +
        'and a Bible verse to open every wave.',
      features: [
        'Two thumb sticks: slide left to move, tap right to shoot, hold to charge a Glory shot',
        "Seven bosses fought in phases: Goliath, Apollyon, Pharaoh's chariots, the great image, the Dragon, Leviathan and the Beast",
        'Five chapters from the Night of Bethlehem to New Jerusalem, each with its own sky and music',
        'Talents to spend in the Armory on the armour of God, and four weapons to upgrade',
        'Catch the Scroll of Wisdom and answer a Bible quiz for a blessing',
        'A Bible verse opens every wave (King James Version and Luther 1912)',
        'English and German, playable offline, with progress kept on the device',
      ],
      shots: shots('faith-invaders', 'en', 7),
      verse: 'Let us therefore cast off the works of darkness, and let us put on the armour of light.',
      verseRef: 'Romans 13:12',
      meta: [
        ['Category', 'Game · arcade'],
        ['Platforms', 'Web'],
        ['Price', 'Free'],
        ['Languages', 'German, English'],
        ['Chapters', '5'],
        ['Bosses', '7'],
        ['Account', 'Not required'],
      ],
    },
  },

  /* A project is not installed from here: no web and no play link, so its
   * page offers the source instead. */
  {
    id: 'herde',
    kind: 'project',
    art: ART.herde,
    icon: '/media/icons/herde.webp',
    licence: 'apache-2.0',
    github: 'https://github.com/schaefchens/herde',
    platforms: 'macOS · Linux · Windows',
    de: {
      name: 'herde',
      badge: 'Projekt',
      tagline: 'KI-Arbeit — Sprache und Text — auf eigenen Rechnern und auf geliehenen.',
      body:
        'herde erledigt KI-Arbeit — Sprache und Text — für jedes Projekt, das sein Protokoll ' +
        'spricht, auf eigenen Rechnern und auf solchen, die andere dafür leihen: einem Mac oder ' +
        'einem Linux- oder Windows-PC mit Docker. Der Worker verbindet sich von sich aus mit ' +
        'seinen Projekten; er braucht weder eine öffentliche Adresse noch einen offenen Port und ' +
        'arbeitet hinter jeder Firewall. Arche Radio ist das erste Projekt: Dort sprechen Rechner ' +
        'mit herde für die KI-Moderation.',
      features: [
        'Sprache mit Qwen3-TTS: neun Stimmen in zehn Sprachen, und eine Anweisung, wie es klingen soll',
        'Eigene Stimmen, aus einer kurzen Aufnahme geklont — die eines Menschen nur mit dessen Einverständnis',
        'Text über Ollama, mit Antworten, die dem JSON-Schema der Aufgabe folgen',
        'Live-Arbeit zuerst, dann was ein Mensch erwartet, dann der Rest — und nur, was rechtzeitig fertig wird',
        'Pausieren, wann immer du den Rechner brauchst, oder feste Zeiten geben: abends, am Wochenende',
        'Ein geliehener Rechner bekommt nur öffentliche Arbeit, und was eine Aufgabe enthält, schreibt herde nie ins Log',
        'herde serve: ein kleines eigenes Projekt, um den ganzen Weg selbst auszuprobieren',
      ],
      verse:
        'Dienet einander, ein jeglicher mit der Gabe, die er empfangen hat, als die guten ' +
        'Haushalter der mancherlei Gnade Gottes.',
      verseRef: '1. Petrus 4,10',
      meta: [
        ['Kategorie', 'Infrastruktur · KI'],
        ['Plattformen', 'macOS · Linux · Windows'],
        ['GPU für Sprache', 'Apple Silicon · NVIDIA 8 GB+'],
        ['Preis', 'Kostenlos'],
        ['Lizenz', 'Apache 2.0'],
        ['Beitritt', 'Per Einladung eines Projekts'],
      ],
    },
    en: {
      name: 'herde',
      badge: 'Project',
      tagline: 'AI work — speech and text — on your own computers, and on lent ones.',
      body:
        'herde does AI work — speech and text — for any project that speaks its protocol, on ' +
        'your own computers and on those of people who lend theirs: a Mac, or a Linux or Windows ' +
        'PC with Docker. The worker connects out to its projects, so it needs no public address ' +
        'and no open port, and works behind any firewall. Arche Radio is the first project: ' +
        'there, computers running herde speak for its AI hosts.',
      features: [
        'Speech with Qwen3-TTS: nine voices in ten languages, and a direction for how it should sound',
        'Voices of your own, cloned from a short recording — of a real person only with their consent',
        "Text through Ollama, with answers that follow the task's JSON schema",
        'Live work first, then what a person waits for, then the rest — and only what it can finish in time',
        'Pause it whenever you need the computer, or give it hours: evenings, weekends',
        'A lent computer only gets public work, and herde never writes what a task holds to its log',
        'herde serve: a little project of your own, to try the whole path yourself',
      ],
      verse:
        'As every man hath received the gift, even so minister the same one to another, as ' +
        'good stewards of the manifold grace of God.',
      verseRef: '1 Peter 4:10',
      meta: [
        ['Category', 'Infrastructure · AI'],
        ['Platforms', 'macOS · Linux · Windows'],
        ['GPU for speech', 'Apple Silicon · NVIDIA 8 GB+'],
        ['Price', 'Free'],
        ['License', 'Apache 2.0'],
        ['Joining', 'By invitation from a project'],
      ],
    },
  },
]

export const byId = (id: string): Entry | undefined => ENTRIES.find((e) => e.id === id)
export const byKind = (kind: Kind): Entry[] => ENTRIES.filter((e) => e.kind === kind)
