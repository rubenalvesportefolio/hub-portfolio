/* ---------- Bilingual site (English / Portuguese) ----------
   This site has no build step, so translation happens in the browser:
   every piece of visible copy lives here once per language, and each
   element in the HTML points at it with a data-i18n* attribute.

   Marking up a page
   -----------------
     data-i18n="key"                     -> replaces the element's text
     data-i18n-attr="attr:key;attr:key"  -> sets one or more attributes
                                            (placeholder, aria-label,
                                            alt, content, ...)

   A <title> is just text, so it uses data-i18n like anything else; a
   <meta name="description"> uses data-i18n-attr="content:...".

   Headings that mix styles are split rather than translated as markup,
   so no translation string ever contains HTML:

     <h1><span data-i18n="home.title.line1">...</span><br>
         <em data-i18n="home.title.line2">...</em></h1>

   Copy that only exists inside script.js (gallery captions, the project
   detail page, ...) is fetched with I18N.t('key') instead.

   Adding a language
   -----------------
   Add its code to SUPPORTED, add a matching block to TRANSLATIONS, and
   add a button to the .lang-switch in every page's header. CI fails if
   the languages don't define exactly the same keys, so a forgotten
   string is caught before it ships - see scripts/validate-site.mjs.

   Project titles and descriptions are NOT here: they live next to the
   project itself in script.js (PROJECTS[...].i18n.pt), so adding a
   project still means editing one place. Tags are shared vocabulary,
   so they are translated once in TAG_TRANSLATIONS below. */

const SUPPORTED_LANGUAGES = ['en', 'pt'];
const DEFAULT_LANGUAGE = 'en';
const LANGUAGE_STORAGE_KEY = 'preferredLanguage';

const TRANSLATIONS = {
  en: {
    // --- Header / navigation (every page) ---
    'nav.home': 'Home',
    'nav.work': 'Work',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.cv': 'Download CV ↓',
    'nav.aria.brand': 'Homepage',
    'nav.aria.primary': 'Primary navigation',
    'nav.aria.menu': 'Open menu',
    'nav.aria.language': 'Language',
    'nav.aria.langEn': 'Switch to English',
    'nav.aria.langPt': 'Mudar para português',

    // --- Display settings (gear in the header, every page) ---
    'settings.aria.open': 'Display settings',
    'settings.title': 'Display',
    'settings.full': 'Full experience',
    'settings.note.full': 'Animations on.',
    'settings.note.lite': 'Lite mode: no animations - easier on your battery.',

    // --- <title> and <meta name="description"> ---
    'meta.home.title': 'Ruben Alves - Graphic Designer & 3D Artist',
    'meta.home.desc': 'Portfolio of Ruben Alves, a graphic designer and 3D artist based in Castelo Branco, Portugal.',
    'meta.work.title': 'Work - Ruben Alves',
    'meta.work.desc': 'Selected 3D and graphic design work by Ruben Alves.',
    'meta.about.title': 'About - Ruben Alves',
    'meta.about.desc': 'About Ruben Alves - graphic designer and 3D artist based in Castelo Branco, Portugal.',
    'meta.contact.title': 'Contact - Ruben Alves',
    'meta.contact.desc': 'Get in touch with Ruben Alves, and download the full CV.',
    'meta.best.title': 'Best Projects - Ruben Alves',
    'meta.best.desc': "A short, curated list of Ruben Alves's strongest 3D and graphic design projects.",
    'meta.project.title': 'Project - Ruben Alves',
    'meta.project.desc': 'A project by Ruben Alves.',
    'meta.404.title': 'Page not found - Ruben Alves',
    'meta.404.desc': "This page doesn't exist on Ruben Alves's portfolio.",
    'notfound.eyebrow': 'ERROR 404',
    'notfound.title.line1': 'Nothing here',
    'notfound.title.line2': 'to render.',
    'notfound.text': "This page doesn't exist - it may have moved, or the link has a typo. The work is still where it was.",
    'notfound.home': 'Back to Home',
    'notfound.work': 'See the work',
    'meta.urbaneyept.title': 'UrbanEyePT - Ruben Alves',
    'meta.urbaneyept.desc': 'Commissioned work by Ruben Alves for UrbanEyePT - icon design and social media visuals.',

    // --- Home ---
    'home.eyebrow': 'GRAPHIC DESIGNER · 3D ARTIST',
    'home.title.line1': 'I build visuals',
    'home.title.line2': 'people remember.',
    'home.text': 'I design labels, social media content and print-ready artwork, and bring products to life with photorealistic 3D renders in Blender.',
    'home.cta.work': 'Explore selected work',
    'home.cta.best': 'See my best projects',
    'home.play': 'Play',
    'home.play.stop': 'Stop',
    'home.play.hud': 'Knight mode - move the cursor (or tap) and he follows.',
    'home.play.greet': 'Hail, traveller! Lead the way.',
    'home.featured.eyebrow': 'SELECTED WORK',
    'home.featured.title.line1': 'A few',
    'home.featured.title.line2': 'favourites.',
    'home.featured.all': 'All best projects ↗',

    // --- Work ---
    'work.eyebrow': 'SELECTED WORK',
    'work.title.line1': 'Projects with',
    'work.title.line2': 'a point of view.',
    'work.intro': 'Pick a category, then search by tag to narrow the results - separate multiple tags with a comma.',
    'work.tabs.aria': 'Work categories',
    'work.search.aria': 'Search projects by tag',
    'tab.3d': '3D',
    'tab.graphic': 'Graphic Design',
    'tab.3dprint': '3D Printable',
    'tab.contests': 'Contests',
    'tab.commissions': 'Commissions',
    'tab.games': 'Games',

    // --- Gallery tiles + search (rendered by script.js) ---
    'gallery.viewDetails': 'View details ↗',
    'gallery.viewProject': 'View project ↗',
    'gallery.viewCase': 'View case study ↗',
    'gallery.noLink': 'Link coming soon',
    'gallery.empty': 'Projects coming soon.',
    'gallery.noMatches': 'No projects tagged {tags}.',
    'gallery.searchHint': 'Search by tag - e.g. {tag} (comma for more)',
    'gallery.searchFallback': 'Search by tag',

    // --- Category names (project detail eyebrow) ---
    'cat.3d': '3D',
    'cat.graphic': 'Graphic Design',
    'cat.contests': 'Contest',
    'cat.games': 'Game',
    'cat.commissions': 'Commission',
    'cat.3dprint': '3D Printable',

    // --- About ---
    'about.eyebrow': 'ABOUT',
    'about.title.line1': '3D thinking.',
    'about.title.line2': 'Graphic discipline.',
    'about.lead': "I'm Ruben Alves, a graphic designer and 3D artist based in Castelo Branco, Portugal, and a recent graduate in Communication Design and Audiovisual.",
    'about.body': "I already have real client work behind me: a honey label taken from concept to print-ready artwork that meets food-labelling rules, and a 3D Instagram banner for UrbanEyePT. I back up the design with 3D product visualization in Blender, creating photorealistic renders to present and promote brands. I'm looking for my first role in graphic design - at an agency, a print shop or a marketing team.",
    'about.facts.basedIn': 'Based in',
    'about.facts.basedInValue': 'Castelo Branco, Portugal',
    'about.facts.availableFor': 'Available for',
    'about.facts.availableForValue': 'Graphic design roles · Freelance',
    'about.facts.focus': 'Focus',
    'about.facts.focusValue': 'Graphic Design · Labels & Packaging · 3D Product Visualization',
    'about.facts.languages': 'Languages',
    'about.facts.languagesValue': 'Portuguese (native) · English (B2)',
    'about.edu.title': 'Education',
    'about.edu.degree': 'BA in Communication Design and Audiovisual',
    'about.edu.degreeSchool': 'Polytechnic Institute of Castelo Branco - ESART',
    'about.edu.finalProject': 'Final project: Protocol - Marked ↗',
    'about.edu.secondary': 'Visual Arts (secondary school)',
    'about.beyond.title': 'Beyond the degree',
    'about.beyond.jam': 'Game jam - 2D art in Aseprite for a game made as a team.',
    'about.beyond.jamLink': 'See the game: Jorge ↗',
    'about.beyond.cta': 'Treasurer - Academic Traditions Committee',
    'about.beyond.ae': "Students' Union - helped organise academic events",
    'about.beyond.tuna': 'Active member of the academic tuna',
    'about.clients.title': 'Client work',
    'about.clients.mel': 'Mel - honey label',
    'about.clients.melText': 'Label from concept to print-ready artwork, meeting food-labelling rules - printed and on the jars being sold.',
    'about.clients.urban': 'UrbanEyePT - Instagram banner',
    'about.clients.urbanText': "3D panoramic banner made in Blender, split into three posts pinned on the brand's Instagram profile - published.",
    'about.clients.link': 'See the project ↗',
    'about.tools.familiar': 'Main tools',
    'about.tools.some': 'Also use',
    'about.tools.learning': 'Currently learning',

    // --- Contact ---
    'contact.eyebrow.experience': 'CURRICULUM VITAE',
    'contact.title.line1': 'Want the full',
    'contact.title.line2': 'story?',
    'contact.cvText': 'My CV brings together my education, key projects, software skills, languages and activities beyond the degree.',
    'contact.cv.download': 'Download CV',
    'contact.eyebrow.work': "LET'S WORK",
    'contact.work.line1': 'Have a project',
    'contact.work.line2': 'in mind?',

    // --- Best projects ---
    'best.eyebrow': 'BEST WORK',
    'best.title.line1': 'A closer look at',
    'best.title.line2': 'my strongest work.',
    'best.intro': "A short, curated edit of the work I'm proudest of.",
    'best.section.3d': '3D',
    'best.section.graphic': 'Graphic Design',

    // --- Project detail ---
    'project.eyebrow': 'PROJECT',
    'project.skills': 'Skills Applied',
    'project.date': 'Date',
    'project.notFound.title': 'Project not found',
    'project.notFound.body': "This project doesn't exist, or may have moved. Head back to Work to find it.",
    'project.descFallback': "Add a short description of this project - the brief, the process, and what you're proud of.",
    'project.viewFull': 'View full project',
    'project.downloadPdf': 'Download PDF',
    'project.viewPdf': 'View PDF online',
    'project.galleryAlt': '{title} - image {n}',
    'project.lightbox.close': 'Close',
    'project.playVideo': 'Play video: {title}',
    'project.videoTitle': '{title} - video',
    'project.watchVideo': 'Watch the video',
    'project.software': 'Software',
    'project.tagLink': 'See all projects tagged {tag}',
    'project.prev': 'Previous project',
    'project.next': 'Next project',
    'project.pagerAria': 'More projects',
    'project.lightbox.prev': 'Previous image',
    'project.lightbox.next': 'Next image',
    'project.lightbox.counter': '{n} / {total}',
    'project.watchYoutube': 'Watch on YouTube',

    // --- "Back to ..." links (label depends on where you came from) ---
    'back.template': '← Back to {target}',
    'back.work': 'Work',
    'back.best': 'Best Projects',
    'back.home': 'Home',

    // --- Commission pages (shared by every commission case study) ---
    'commission.eyebrow': 'COMMISSION',
    'commission.workFor': 'Work for',

    // --- UrbanEyePT commission page ---
    'urbaneyept.logoAlt': 'UrbanEyePT logo',
    'urbaneyept.body': 'UrbanEyePT is a platform for reporting and managing city issues - not just an app, but a new way to run cities. Work for them has covered icon design for the product and 3D-rendered visuals for social media.',
    'urbaneyept.date': 'July 2026',
    'urbaneyept.icons.tag': 'GRAPHIC DESIGN',
    'urbaneyept.icons.title': 'Icon Library',
    'urbaneyept.icons.cta': 'View on Behance ↗',
    'urbaneyept.icons.alt': 'UrbanEye Icon Library',
    'urbaneyept.insta.tag': '3D / SOCIAL',
    'urbaneyept.insta.title': 'Instagram Post',
    'urbaneyept.insta.cta': 'View on Instagram ↗',
    'urbaneyept.insta.alt': 'UrbanEye Instagram post render',

    // --- Komplexo case study (commission-komplexo.html) ---
    'komplexo.eyebrow': "COMMISSION · SOCIAL MEDIA",
    'komplexo.logoAlt': "Komplexo Social Club logo",
    'komplexo.lead': "Komplexo is a social club on Praça de Camões in Castelo Branco, in the historic building many people still know as Património. It has three very different spaces: the Main Room, a bar with stucco ceilings and white columns; a quieter reserved room; and the Club, a dance floor that opens on party nights. Under its new name it needed to be seen, so I took on its Instagram: photography, stories, feed posts, reels and a calendar that keeps it posting every day.",
    'komplexo.facts.client': "Client",
    'komplexo.facts.clientValue': "Komplexo Social Club, Castelo Branco",
    'komplexo.facts.role': "My role",
    'komplexo.facts.roleValue': "Photography · Stories & feed · Reels · Content calendar",
    'komplexo.facts.platform': "Platform",
    'komplexo.facts.platformValue': "Instagram - stories, feed posts and reels",
    'komplexo.facts.status': "Status",
    'komplexo.facts.statusValue': "Ongoing, since December 2026",
    'komplexo.s1.eyebrow': "01 — THE STARTING POINT",
    'komplexo.s1.title': "What was there before",
    'komplexo.s1.text': "The old posts barely showed the space or the cocktails, and no two looked alike. Before designing anything, I listed what was getting in the way:",
    'komplexo.s1.c1t': "No shared identity",
    'komplexo.s1.c1d': "Every post used different fonts, colours and versions of the logo.",
    'komplexo.s1.c2t': "Visible mistakes",
    'komplexo.s1.c2d': "Typos such as «Castelo Branoo» and «Afther Christmas» had gone out in published stories.",
    'komplexo.s1.c3t': "Text cut off",
    'komplexo.s1.c3d': "Titles ran off the image, and Instagram's own buttons covered key information.",
    'komplexo.s1.c4t': "Too much text",
    'komplexo.s1.c4d': "Whole menus in a story that lasts a few seconds - the price, which is what people decide on, got lost.",
    'komplexo.s1.audiences': "And one brand had to speak to very different crowds: people who come for a quiet cocktail in an elegant room, and people who head down to the Club to dance until 6 am.",
    'komplexo.s2.eyebrow': "02 — PHOTOGRAPHY",
    'komplexo.s2.title': "Showing the space for the first time",
    'komplexo.s2.text': "I photographed the spaces myself, on my phone: one session at the bar on 17 December (the bottle shelf with its garland, the stucco, an old spotlight) and another on the night of 19 December (the party, the reserved room, the cocktails). Many shots were low-resolution, so they were denoised, graphics were rebuilt as vectors and everything was rendered at 2× before scaling down - no grain, no jagged edges. The Christmas photos got a warm grade with glowing fairy lights; the reserved room kept its own blue and purple light.",
    'komplexo.s2.caption': "Photos used in the posts - shot on my phone, then edited. Click to enlarge.",
    'komplexo.photo.cocktail05': "A cocktail with an orange peel, held up at the bar",
    'komplexo.photo.kneon08': "The blue neon K on the Club wall",
    'komplexo.photo.jantar01': "The dining room set for a dinner",
    'komplexo.photo.cubo08': "A red neon display box with mirror balls in the Club",
    'komplexo.photo.letreiro02': "The illuminated Komplexo sign framed in red light",
    'komplexo.photo.jantar02': "Long tables set for a group dinner",
    'komplexo.photo.jantar03': "A corner of the dining room with a lamp and blue light",
    'komplexo.s3.eyebrow': "03 — THE SYSTEM",
    'komplexo.s3.title': "What never changes",
    'komplexo.s3.text': "Komplexo's existing logo set the palette - creme, black, bordeaux, sage and rose - with Club Blue and a neon look kept for the Club alone. Instrument Serif carries the headlines, often with an italic second line in rose; Archivo Expanded does the small capitals labels and Archivo the address. Most posts share one layout: the logo top left, the photo full-bleed under a dark gradient, a two-line headline, «Hoje estamos abertos · Main Room» and a fine footer with the address and WhatsApp, all inside Instagram's safe zones. One rule mattered more than any other: when only the bar is open, nothing may suggest the Club.",
    'komplexo.s3.alt': "The shared base of the system: six brand colours, two typefaces and the safe zones of a 1080×1920 story",
    'komplexo.s3.caption': "From the content guide I wrote for Komplexo (in Portuguese). Click to enlarge.",
    'komplexo.s4.eyebrow': "05 — STORY FAMILIES",
    'komplexo.s4.title': "One kind of story for each moment",
    'komplexo.s4.text': "Over 100 finished stories, in families with their own colours and rules: the four from the content guide, plus notices for last-minute news. Click any story to see it larger.",
    'komplexo.famA.name': "Dinners and food",
    'komplexo.famA.count': "20 stories",
    'komplexo.famA.text': "Christmas menus, company dinners and buffets. A light background and a photo of the room; the price is always the biggest thing after the title. Posted a week ahead, with a reminder two days before.",
    'komplexo.famA.alt': "Komplexo story: dinners and food",
    'komplexo.famB.name': "Parties and music",
    'komplexo.famB.count': "29 stories",
    'komplexo.famB.text': "DJ nights, themed parties, a quiz and live music, on the Club floor or in the Main Room. Darker backgrounds and the boldest formats - a ticket, an arcade screen, a vinyl, a cassette. Line-up, time and entry price always visible. A teaser three days before and a story on the night.",
    'komplexo.famB.alt': "Komplexo story: parties and music",
    'komplexo.famC.name': "Open tonight",
    'komplexo.famC.count': "34 stories",
    'komplexo.famC.text': "The everyday story for opening days without an event: little text, a lot of atmosphere, a reminder that Komplexo is open. Posted in the late afternoon, rotating templates so none repeats in the same week.",
    'komplexo.famC.alt': "Komplexo story: open tonight",
    'komplexo.famD.name': "Calendar and special dates",
    'komplexo.famD.count': "10 stories",
    'komplexo.famD.text': "The month's agenda, posted on the 1st and again mid-month, plus the big nights such as New Year's Eve. It gives the account its rhythm - people learn to look for it.",
    'komplexo.famD.alt': "Komplexo story: agenda and special dates",
    'komplexo.feed.eyebrow': "06 — THE FEED",
    'komplexo.feed.title': "The feed, planned as a whole",
    'komplexo.feed.text': "The same system carries over to the feed. Posts started square (1:1); after testing them on the profile and in Meta Business Suite - and seeing shared stories cropped - everything moved to 4:5 (1080×1350), with nothing important in the side margins the 3:4 profile grid cuts off. I planned all of December in advance and laid it out on a test account first, so dinners, Club nights, the bar and the big dates take turns and the profile reads as one place.",
    'komplexo.feed.caption': "The December feed as it looks on the profile grid, newest first - previewed on a test account before going live.",
    'komplexo.feed.alt': "Komplexo feed post",
    'komplexo.s5.eyebrow': "08 — THE CALENDAR",
    'komplexo.s5.title': "Komplexo in stories, every day",
    'komplexo.s5.text': "The month is planned in advance. Every opening day gets a story, every event gets a teaser and a story on the night, dinners are announced a week ahead, and closed days show photos from the night before. Each kind of story has its time: 1 pm for teasers, 6 pm for \"open tonight\", 7 pm on event nights. This was the initial plan, and it changed along the month - the Duo Harmony concert was cancelled, the quiz moved to 22:00 and the holiday hours were set later - so the stories changed with it.",
    'komplexo.s5.days': "days with a story",
    'komplexo.s5.stories': "stories in the month",
    'komplexo.s5.open': "opening days",
    'komplexo.s5.events': "events",
    'komplexo.s5.alt': "The December story calendar for Komplexo, day by day",
    'komplexo.s5.caption': "The initial calendar for 10-31 December (in Portuguese) - it changed during the month. Click to enlarge.",
    'komplexo.s6.eyebrow': "09 — PROCESS",
    'komplexo.s6.title': "How each story is made",
    'komplexo.s6.text': "I started with five designs and refined them, version by version, until they carried what Komplexo is - then built the rest of the system once the owner approved them. Most pieces still went through three to eight versions before the choice. Three examples:",
    'komplexo.s6.step1': "Gather the information: agenda, menus, line-ups, opening hours.",
    'komplexo.s6.step2': "Photograph the space and the nights.",
    'komplexo.s6.step3': "Edit the photo: light, colour, sharpness and a 9:16 crop.",
    'komplexo.s6.step4': "Pick the right family and template for the moment.",
    'komplexo.s6.step5': "Lay it out on the shared base.",
    'komplexo.s6.step6': "Check dates, artists' names, spelling, safe zones and legibility on a phone, and confirm dates, times and prices with the owner.",
    'komplexo.s6.step7': "Export as JPG, PDF and an editable PDF, then publish following the month's calendar.",
    'komplexo.status.eyebrow': "WORK IN PROGRESS",
    'komplexo.instagram': "See Komplexo on Instagram",
    'komplexo.status.text': "Stories have been going out since December 2026. Results from Instagram Insights will be added once there are a few months to compare.",
    'komplexo.facts.tools': "Tools",
    'komplexo.facts.toolsValue': "HTML/CSS with Claude (AI-assisted) · Illustrator · ffmpeg, OpenCV",
    'komplexo.sel.eyebrow': "04 — SELECTED STORIES",
    'komplexo.sel.title': "Six stories, six ideas",
    'komplexo.sel.text': "Short lines, a pun when it works, and the reader addressed as «tu» - often with a question, to pull replies and polls in the stories. Click any story to see it larger.",
    'komplexo.sel.x56.name': "Grinalda",
    'komplexo.sel.x56.text': "Christmas has reached the bar - when are you coming? The bottle shelf with its garland, in a warm grade with glowing lights. The line was picked after three versions (see Process).",
    'komplexo.sel.x53c.name': "Portal",
    'komplexo.sel.x53c.text': "Come in, the bar is open. The photo is cut precisely between the two lit pillars, with a mask through the doorway - one of three framings (Pillars, Portal, Passage).",
    'komplexo.sel.x61.name': "Quem guarda a sala",
    'komplexo.sel.x61.text': "Whoever guards the room doesn't say much. The gorilla sculpture with its blue neon ring: a touch of humour to ask for group bookings in the reserved room.",
    'komplexo.sel.x57.name': "Postal de Natal",
    'komplexo.sel.x57.text': "Toast with us until the end of the year. The photo becomes a Christmas postcard on creme, with a round bordeaux stamp carrying the holiday opening dates.",
    'komplexo.sel.m01.name': "DJ Mikas · Equalizador",
    'komplexo.sel.m01.text': "The music style turned into design. The portrait arrived low-resolution and was cut out by hand (denoise, upscale, soft mask); the equaliser was chosen from eight directions (see Process).",
    'komplexo.sel.h02.name': "Horário das festas",
    'komplexo.sel.h02.text': "Open every day, 21 to 31 December except Christmas Eve. It began as an agenda, then two weeks, and ended as a calendar - writing «Aberto» on every line read oddly.",
    'komplexo.famG.name': "Notices and last minute",
    'komplexo.famG.count': "12 stories",
    'komplexo.famG.text': "Closed tonight, full house, postponed, back again: ready-made notices with sample text, so last-minute news goes out in the same look within minutes.",
    'komplexo.famG.alt': "Komplexo story: a notice",
    'komplexo.reels.eyebrow': "07 — REELS",
    'komplexo.reels.title': "Two nights, a few seconds each",
    'komplexo.reels.text': "Short reels (1080×1920, 30 fps) filmed on the night and edited with the same type system as the stories. Both end the same way: the logo and the address rise one after the other with a soft ease-out over the blurred, darkened video.",
    'komplexo.reels.esartuna.title': "ESARTuna · 16 December",
    'komplexo.reels.esartuna.text': "The ESARTuna gift swap and quiz in the Main Room. Brightened, sped up to 1.25×, stabilised and cut down to three clips with soft transitions; the text thanks the tuna and shows off the room. The sound is the tuna's own recording, used with permission (I'm a member), cleaned up and lowered after 6 seconds; the ESARTuna logo closes it.",
    'komplexo.reels.anos80.title': "Anos 80 & Música Latina · 19 December",
    'komplexo.reels.anos80.text': "12.8 seconds, three stabilised clips: the Main Room in party lights, the 80s Snowflake Spritz being made and the lights on the ceiling. It has no sound on purpose - the party music is copyrighted, so a licensed 80s track is added from Instagram's own library.",
    'komplexo.reels.note': "Muted to start - press play and turn the sound on for the ESARTuna reel.",
    'komplexo.iter1.title': "One photo, three headlines",
    'komplexo.iter2.title': "From an agenda to a calendar",
    'komplexo.iter3.title': "Eight ways to draw a DJ night",
    'komplexo.chosen': "Chosen",
    'komplexo.iter.alt': "An earlier version of a Komplexo story",
    'komplexo.s6.stepsIntro': "And the steps every story goes through:",
    'komplexo.sel.alt': "A selected Komplexo story",
    'komplexo.reels.alt': "Komplexo reel",
    'meta.komplexo.title': "Komplexo - Ruben Alves",
    'meta.komplexo.desc': "Social media for Komplexo Social Club, Castelo Branco: photography, an Instagram Stories system and a monthly content calendar, by Ruben Alves.",
    'about.clients.komplexo': "Komplexo - Instagram",
    'about.clients.komplexoText': "Photography, over 100 stories, feed posts and two reels, with a daily content calendar, for a social club in Castelo Branco - ongoing.",
  },

  pt: {
    // --- Cabeçalho / navegação (todas as páginas) ---
    'nav.home': 'Início',
    'nav.work': 'Trabalhos',
    'nav.about': 'Sobre',
    'nav.contact': 'Contacto',
    'nav.cv': 'Descarregar CV ↓',
    'nav.aria.brand': 'Página inicial',
    'nav.aria.primary': 'Navegação principal',
    'nav.aria.menu': 'Abrir menu',
    'nav.aria.language': 'Idioma',
    'nav.aria.langEn': 'Switch to English',
    'nav.aria.langPt': 'Mudar para português',

    // --- Display settings (gear in the header, every page) ---
    'settings.aria.open': 'Definições de visualização',
    'settings.title': 'Visualização',
    'settings.full': 'Experiência completa',
    'settings.note.full': 'Animações ligadas.',
    'settings.note.lite': 'Modo leve: sem animações - poupa a bateria.',

    // --- <title> e <meta name="description"> ---
    'meta.home.title': 'Ruben Alves - Designer Gráfico & Artista 3D',
    'meta.home.desc': 'Portfólio de Ruben Alves, designer gráfico e artista 3D em Castelo Branco, Portugal.',
    'meta.work.title': 'Trabalhos - Ruben Alves',
    'meta.work.desc': 'Trabalhos selecionados de 3D e design gráfico de Ruben Alves.',
    'meta.about.title': 'Sobre - Ruben Alves',
    'meta.about.desc': 'Sobre Ruben Alves - designer gráfico e artista 3D em Castelo Branco, Portugal.',
    'meta.contact.title': 'Contacto - Ruben Alves',
    'meta.contact.desc': 'Entra em contacto com Ruben Alves e descarrega o CV completo.',
    'meta.best.title': 'Melhores Projetos - Ruben Alves',
    'meta.best.desc': 'Uma seleção curta dos melhores projetos de 3D e design gráfico de Ruben Alves.',
    'meta.project.title': 'Projeto - Ruben Alves',
    'meta.project.desc': 'Um projeto de Ruben Alves.',
    'meta.404.title': 'Página não encontrada - Ruben Alves',
    'meta.404.desc': 'Esta página não existe no portefólio do Ruben Alves.',
    'notfound.eyebrow': 'ERRO 404',
    'notfound.title.line1': 'Nada aqui',
    'notfound.title.line2': 'para renderizar.',
    'notfound.text': 'Esta página não existe - pode ter mudado de sítio, ou o link tem um erro. Os trabalhos continuam onde estavam.',
    'notfound.home': 'Voltar ao Início',
    'notfound.work': 'Ver os trabalhos',
    'meta.urbaneyept.title': 'UrbanEyePT - Ruben Alves',
    'meta.urbaneyept.desc': 'Trabalho por encomenda de Ruben Alves para a UrbanEyePT - design de ícones e visuais para redes sociais.',

    // --- Início ---
    'home.eyebrow': 'DESIGNER GRÁFICO · ARTISTA 3D',
    'home.title.line1': 'Crio visuais',
    'home.title.line2': 'que ficam na memória.',
    'home.text': 'Desenho rótulos, conteúdos para redes sociais e artes-finais para impressão, e dou vida a produtos com renders 3D fotorrealistas em Blender.',
    'home.cta.work': 'Ver trabalhos selecionados',
    'home.cta.best': 'Ver os meus melhores projetos',
    'home.play': 'Jogar',
    'home.play.stop': 'Parar',
    'home.play.hud': 'Modo cavaleiro - move o cursor (ou toca no ecrã) e ele segue-te.',
    'home.play.greet': 'Saudações, viajante! Mostra-me o caminho.',
    'home.featured.eyebrow': 'TRABALHOS EM DESTAQUE',
    'home.featured.title.line1': 'Alguns',
    'home.featured.title.line2': 'favoritos.',
    'home.featured.all': 'Todos os melhores projetos ↗',

    // --- Trabalhos ---
    'work.eyebrow': 'TRABALHOS SELECIONADOS',
    'work.title.line1': 'Projetos com',
    'work.title.line2': 'um ponto de vista.',
    'work.intro': 'Escolhe uma categoria e pesquisa por etiqueta para filtrar os resultados - separa várias etiquetas com vírgulas.',
    'work.tabs.aria': 'Categorias de trabalho',
    'work.search.aria': 'Pesquisar projetos por etiqueta',
    'tab.3d': '3D',
    'tab.graphic': 'Design Gráfico',
    'tab.3dprint': 'Impressão 3D',
    'tab.contests': 'Concursos',
    'tab.commissions': 'Encomendas',
    'tab.games': 'Jogos',

    // --- Grelha de projetos + pesquisa (gerados pelo script.js) ---
    'gallery.viewDetails': 'Ver detalhes ↗',
    'gallery.viewProject': 'Ver projeto ↗',
    'gallery.viewCase': 'Ver caso de estudo ↗',
    'gallery.noLink': 'Ligação em breve',
    'gallery.empty': 'Projetos em breve.',
    'gallery.noMatches': 'Nenhum projeto com a etiqueta {tags}.',
    'gallery.searchHint': 'Pesquisar por etiqueta - ex.: {tag} (vírgula para mais)',
    'gallery.searchFallback': 'Pesquisar por etiqueta',

    // --- Nomes das categorias (sobretítulo da página de projeto) ---
    'cat.3d': '3D',
    'cat.graphic': 'Design Gráfico',
    'cat.contests': 'Concurso',
    'cat.games': 'Jogo',
    'cat.commissions': 'Encomenda',
    'cat.3dprint': 'Impressão 3D',

    // --- Sobre ---
    'about.eyebrow': 'SOBRE',
    'about.title.line1': 'Pensamento 3D.',
    'about.title.line2': 'Disciplina gráfica.',
    'about.lead': 'Sou o Ruben Alves, designer gráfico e artista 3D em Castelo Branco, Portugal, recém-licenciado em Design de Comunicação e Audiovisual.',
    'about.body': 'Já tenho trabalho real para clientes: um rótulo de mel levado do conceito à arte-final para impressão, cumprindo as regras de rotulagem alimentar, e um banner 3D para o Instagram da UrbanEyePT. Complemento o design com visualização de produto 3D em Blender, criando renders fotorrealistas para apresentar e divulgar marcas. Procuro uma primeira oportunidade em design gráfico - numa agência, numa gráfica ou num departamento de marketing.',
    'about.facts.basedIn': 'Sediado em',
    'about.facts.basedInValue': 'Castelo Branco, Portugal',
    'about.facts.availableFor': 'Disponível para',
    'about.facts.availableForValue': 'Emprego em design gráfico · Freelance',
    'about.facts.focus': 'Foco',
    'about.facts.focusValue': 'Design Gráfico · Rótulos e Embalagens · Visualização de Produto 3D',
    'about.facts.languages': 'Línguas',
    'about.facts.languagesValue': 'Português (nativo) · Inglês (B2)',
    'about.edu.title': 'Formação',
    'about.edu.degree': 'Licenciatura em Design de Comunicação e Audiovisual',
    'about.edu.degreeSchool': 'Instituto Politécnico de Castelo Branco - ESART',
    'about.edu.finalProject': 'Projeto final: Protocol - Marked ↗',
    'about.edu.secondary': 'Artes Visuais (ensino secundário)',
    'about.beyond.title': 'Para além do curso',
    'about.beyond.jam': 'Game jam - arte 2D em Aseprite para um jogo desenvolvido em equipa.',
    'about.beyond.jamLink': 'Ver o jogo: Jorge ↗',
    'about.beyond.cta': 'Tesoureiro - Comissão de Tradições Académicas',
    'about.beyond.ae': 'Associação de Estudantes - colaboração na organização de eventos académicos',
    'about.beyond.tuna': 'Membro ativo da tuna académica',
    'about.clients.title': 'Trabalho para clientes',
    'about.clients.mel': 'Mel - rótulo de mel',
    'about.clients.melText': 'Rótulo do conceito à arte-final para impressão, cumprindo as regras de rotulagem alimentar - impresso e aplicado nos frascos à venda.',
    'about.clients.urban': 'UrbanEyePT - banner para o Instagram',
    'about.clients.urbanText': 'Banner panorâmico 3D feito em Blender, dividido em três publicações afixadas no perfil de Instagram da marca - publicado.',
    'about.clients.link': 'Ver o projeto ↗',
    'about.tools.familiar': 'Ferramentas principais',
    'about.tools.some': 'Também uso',
    'about.tools.learning': 'A aprender',

    // --- Contacto ---
    'contact.eyebrow.experience': 'CURRICULUM VITAE',
    'contact.title.line1': 'Queres a história',
    'contact.title.line2': 'completa?',
    'contact.cvText': 'O meu CV reúne a minha formação, os principais projetos, competências em software, línguas e atividades para além do curso.',
    'contact.cv.download': 'Descarregar CV',
    'contact.eyebrow.work': 'VAMOS TRABALHAR',
    'contact.work.line1': 'Tens um projeto',
    'contact.work.line2': 'em mente?',

    // --- Melhores projetos ---
    'best.eyebrow': 'MELHORES TRABALHOS',
    'best.title.line1': 'Um olhar mais atento sobre',
    'best.title.line2': 'os meus melhores trabalhos.',
    'best.intro': 'Uma seleção curta dos trabalhos de que mais me orgulho.',
    'best.section.3d': '3D',
    'best.section.graphic': 'Design Gráfico',

    // --- Página de projeto ---
    'project.eyebrow': 'PROJETO',
    'project.skills': 'Competências Aplicadas',
    'project.date': 'Data',
    'project.notFound.title': 'Projeto não encontrado',
    'project.notFound.body': 'Este projeto não existe ou pode ter mudado de sítio. Volta aos Trabalhos para o encontrar.',
    'project.descFallback': 'Adiciona uma breve descrição deste projeto - o briefing, o processo e aquilo de que te orgulhas.',
    'project.viewFull': 'Ver projeto completo',
    'project.downloadPdf': 'Descarregar PDF',
    'project.viewPdf': 'Ver PDF online',
    'project.galleryAlt': '{title} - imagem {n}',
    'project.lightbox.close': 'Fechar',
    'project.playVideo': 'Reproduzir vídeo: {title}',
    'project.videoTitle': '{title} - vídeo',
    'project.watchVideo': 'Ver o vídeo',
    'project.software': 'Software',
    'project.tagLink': 'Ver todos os projetos com {tag}',
    'project.prev': 'Projeto anterior',
    'project.next': 'Próximo projeto',
    'project.pagerAria': 'Mais projetos',
    'project.lightbox.prev': 'Imagem anterior',
    'project.lightbox.next': 'Imagem seguinte',
    'project.lightbox.counter': '{n} / {total}',
    'project.watchYoutube': 'Ver no YouTube',

    // --- Ligações "Voltar a ..." (o destino depende de onde vieste) ---
    'back.template': '← Voltar {target}',
    'back.work': 'aos Trabalhos',
    'back.best': 'aos Melhores Projetos',
    'back.home': 'ao Início',

    // --- Páginas de encomenda (partilhado por todos os casos de estudo) ---
    'commission.eyebrow': 'ENCOMENDA',
    'commission.workFor': 'Trabalho para',

    // --- Página da encomenda UrbanEyePT ---
    'urbaneyept.logoAlt': 'Logótipo da UrbanEyePT',
    'urbaneyept.body': 'A UrbanEyePT é uma plataforma para reportar e gerir problemas urbanos - não é apenas uma app, mas uma nova forma de gerir cidades. O trabalho para eles incluiu design de ícones para o produto e visuais 3D para redes sociais.',
    'urbaneyept.date': 'julho de 2026',
    'urbaneyept.icons.tag': 'DESIGN GRÁFICO',
    'urbaneyept.icons.title': 'Biblioteca de Ícones',
    'urbaneyept.icons.cta': 'Ver no Behance ↗',
    'urbaneyept.icons.alt': 'Biblioteca de ícones UrbanEye',
    'urbaneyept.insta.tag': '3D / REDES SOCIAIS',
    'urbaneyept.insta.title': 'Publicação no Instagram',
    'urbaneyept.insta.cta': 'Ver no Instagram ↗',
    'urbaneyept.insta.alt': 'Render da publicação de Instagram da UrbanEye',

    // --- Caso de estudo Komplexo (commission-komplexo.html) ---
    'komplexo.eyebrow': "ENCOMENDA · REDES SOCIAIS",
    'komplexo.logoAlt': "Logótipo do Komplexo Social Club",
    'komplexo.lead': "O Komplexo é um social club na Praça de Camões, em Castelo Branco, no edifício histórico que muita gente ainda conhece como Património. Tem três espaços muito diferentes: a Main Room, um bar com estuques e colunas brancas; uma sala reservada, mais calma; e o Club, uma pista de dança que abre nas noites de festa. Com um nome novo, precisava de ser visto - por isso fiquei com o Instagram: fotografia, stories, publicações de feed, reels e um calendário que o mantém a publicar todos os dias.",
    'komplexo.facts.client': "Cliente",
    'komplexo.facts.clientValue': "Komplexo Social Club, Castelo Branco",
    'komplexo.facts.role': "O meu papel",
    'komplexo.facts.roleValue': "Fotografia · Stories e feed · Reels · Calendário de conteúdos",
    'komplexo.facts.platform': "Plataforma",
    'komplexo.facts.platformValue': "Instagram - stories, publicações e reels",
    'komplexo.facts.status': "Estado",
    'komplexo.facts.statusValue': "Em curso, desde dezembro de 2026",
    'komplexo.s1.eyebrow': "01 — PONTO DE PARTIDA",
    'komplexo.s1.title': "O que existia",
    'komplexo.s1.text': "As publicações antigas quase não mostravam o espaço nem os cocktails, e nenhuma se parecia com a outra. Antes de desenhar fosse o que fosse, listei o que estava a atrapalhar:",
    'komplexo.s1.c1t': "Sem identidade comum",
    'komplexo.s1.c1d': "Cada publicação usava tipos de letra, cores e versões do logótipo diferentes.",
    'komplexo.s1.c2t': "Erros visíveis",
    'komplexo.s1.c2d': "Gralhas como «Castelo Branoo» e «Afther Christmas» chegaram a sair em stories publicadas.",
    'komplexo.s1.c3t': "Texto cortado",
    'komplexo.s1.c3d': "Títulos a sair da imagem e informação importante tapada pelos botões do próprio Instagram.",
    'komplexo.s1.c4t': "Demasiado texto",
    'komplexo.s1.c4d': "Ementas inteiras numa story de poucos segundos - o preço, que é o que decide, perdia-se.",
    'komplexo.s1.audiences': "E uma só marca tinha de falar para públicos muito diferentes: quem vem por um cocktail tranquilo numa sala elegante, e quem desce ao Club para dançar até às 6h.",
    'komplexo.s2.eyebrow': "02 — FOTOGRAFIA",
    'komplexo.s2.title': "Mostrar o espaço pela primeira vez",
    'komplexo.s2.text': "Fotografei eu próprio os espaços, com o telemóvel: uma sessão no bar a 17 de dezembro (a garrafeira com a grinalda, os estuques, um holofote antigo) e outra na noite de 19 de dezembro (a festa, a sala reservada, os cocktails). Muitas fotos tinham pouca resolução, por isso levaram denoise, os grafismos passaram a vetoriais e tudo foi renderizado a 2× antes de reduzir - sem grão nem serrilhado. As fotos de Natal ganharam um tratamento quente, com brilho nas luzinhas; a sala reservada manteve a sua luz azul e roxa.",
    'komplexo.s2.caption': "Fotografias usadas nas publicações - tiradas com o telemóvel e depois tratadas. Clica para ampliar.",
    'komplexo.photo.cocktail05': "Um cocktail com casca de laranja, erguido ao balcão",
    'komplexo.photo.kneon08': "O K em néon azul na parede do Club",
    'komplexo.photo.jantar01': "A sala de jantar com a mesa posta",
    'komplexo.photo.cubo08': "Uma caixa em néon vermelho com bolas de espelhos no Club",
    'komplexo.photo.letreiro02': "O letreiro luminoso do Komplexo, emoldurado em luz vermelha",
    'komplexo.photo.jantar02': "Mesas compridas postas para um jantar de grupo",
    'komplexo.photo.jantar03': "Um canto da sala de jantar com um candeeiro e luz azul",
    'komplexo.s3.eyebrow': "03 — O SISTEMA",
    'komplexo.s3.title': "O que nunca muda",
    'komplexo.s3.text': "O logótipo do Komplexo definiu a paleta - creme, preto, bordeaux, verde-salva e rosa -, com o Azul Club e um visual néon reservados ao Club. A Instrument Serif leva os títulos, muitas vezes com a segunda linha em itálico rosa; a Archivo Expanded faz as pequenas legendas em maiúsculas e a Archivo a morada. A maioria dos posts segue um só layout: o logótipo em cima à esquerda, a foto a ocupar tudo sob um gradiente escuro, um título de duas linhas, «Hoje estamos abertos · Main Room» e um rodapé fino com a morada e o WhatsApp, sempre dentro das zonas seguras do Instagram. Uma regra pesou mais do que todas: quando só abre o bar, nada pode sugerir o Club.",
    'komplexo.s3.alt': "A base comum do sistema: seis cores da marca, dois tipos de letra e as zonas seguras de uma story 1080×1920",
    'komplexo.s3.caption': "Do guia de conteúdos que escrevi para o Komplexo. Clica para ampliar.",
    'komplexo.s4.eyebrow': "05 — FAMÍLIAS DE STORIES",
    'komplexo.s4.title': "Um tipo de story para cada momento",
    'komplexo.s4.text': "Mais de 100 stories finais, em famílias com cores e regras próprias: as quatro do guia de conteúdos e ainda os avisos de última hora. Clica numa story para a ver maior.",
    'komplexo.famA.name': "Jantares e gastronomia",
    'komplexo.famA.count': "20 stories",
    'komplexo.famA.text': "Menus de Natal, jantares de empresa e buffets. Fundo claro e uma fotografia da sala; o preço é sempre o maior elemento depois do título. Publicados uma semana antes, com um lembrete dois dias antes.",
    'komplexo.famA.alt': "Story do Komplexo: jantares e gastronomia",
    'komplexo.famB.name': "Festas e música",
    'komplexo.famB.count': "29 stories",
    'komplexo.famB.text': "Noites de DJ, festas temáticas, um quiz e música ao vivo, no Club ou na Main Room. Fundos mais escuros e os formatos mais arriscados - um bilhete, um ecrã de arcada, um vinil, uma cassete. Line-up, horário e entrada sempre visíveis. Um teaser três dias antes e uma story na própria noite.",
    'komplexo.famB.alt': "Story do Komplexo: festas e música",
    'komplexo.famC.name': "Hoje estamos abertos",
    'komplexo.famC.count': "34 stories",
    'komplexo.famC.text': "A story de todos os dias de abertura sem evento: pouco texto, muita atmosfera, a lembrar que o Komplexo está aberto. Publicada ao fim da tarde, rodando os modelos para nenhum se repetir na mesma semana.",
    'komplexo.famC.alt': "Story do Komplexo: hoje estamos abertos",
    'komplexo.famD.name': "Calendário e datas especiais",
    'komplexo.famD.count': "10 stories",
    'komplexo.famD.text': "A agenda do mês, publicada no dia 1 e repetida a meio do mês, e as grandes noites como o Réveillon. É o que dá ritmo à conta - o público aprende a procurá-la.",
    'komplexo.famD.alt': "Story do Komplexo: agenda e datas especiais",
    'komplexo.feed.eyebrow': "06 — O FEED",
    'komplexo.feed.title': "O feed, planeado como um todo",
    'komplexo.feed.text': "O mesmo sistema passa para o feed. Os posts começaram quadrados (1:1); depois de os testar no perfil e no Meta Business Suite - e de ver as stories partilhadas cortadas -, passou tudo para 4:5 (1080×1350), sem nada importante nas margens laterais que a grelha 3:4 do perfil corta. Planeei todo o mês de dezembro com antecedência e montei-o primeiro numa conta de teste, para que jantares, noites no Club, o bar e as grandes datas fossem alternando e o perfil se lesse como um só lugar.",
    'komplexo.feed.caption': "O feed de dezembro como aparece na grelha do perfil, do mais recente para o mais antigo - visto numa conta de teste antes de ir para o ar.",
    'komplexo.feed.alt': "Publicação do feed do Komplexo",
    'komplexo.s5.eyebrow': "08 — O CALENDÁRIO",
    'komplexo.s5.title': "O Komplexo nas stories, todos os dias",
    'komplexo.s5.text': "O mês é planeado com antecedência. Cada dia de abertura tem uma story, cada evento tem um teaser e uma story na própria noite, os jantares são anunciados uma semana antes, e os dias fechados mostram as fotos da noite anterior. Cada tipo de story tem a sua hora: 13h para os teasers, 18h para o «hoje estamos abertos», 19h nas noites de evento. Este foi o plano inicial, e foi mudando ao longo do mês - o concerto dos Duo Harmony foi cancelado, o quiz passou para as 22h e o horário das festas só ficou definido mais tarde -, por isso as stories mudaram com ele.",
    'komplexo.s5.days': "dias com story",
    'komplexo.s5.stories': "stories no mês",
    'komplexo.s5.open': "dias de abertura",
    'komplexo.s5.events': "eventos",
    'komplexo.s5.alt': "O calendário de stories de dezembro do Komplexo, dia a dia",
    'komplexo.s5.caption': "O calendário inicial de 10 a 31 de dezembro - foi mudando ao longo do mês. Clica para ampliar.",
    'komplexo.s6.eyebrow': "09 — PROCESSO",
    'komplexo.s6.title': "Como cada story é feita",
    'komplexo.s6.text': "Comecei com cinco propostas e fui-as afinando, versão a versão, até transmitirem o que o Komplexo é - e construí o resto do sistema depois de o dono as aprovar. Mesmo assim, a maioria das peças passou por três a oito versões antes da escolha. Três exemplos:",
    'komplexo.s6.step1': "Recolher a informação: agenda, menus, line-ups, horários.",
    'komplexo.s6.step2': "Fotografar o espaço e as noites.",
    'komplexo.s6.step3': "Tratar a fotografia: luz, cor, nitidez e recorte 9:16.",
    'komplexo.s6.step4': "Escolher a família e o modelo certos para o momento.",
    'komplexo.s6.step5': "Paginar sobre a base comum.",
    'komplexo.s6.step6': "Rever datas, nomes dos artistas, ortografia, zonas seguras e legibilidade num telemóvel, e confirmar datas, horários e preços com o dono.",
    'komplexo.s6.step7': "Exportar em JPG, PDF e PDF editável, e publicar segundo o calendário do mês.",
    'komplexo.status.eyebrow': "TRABALHO EM CURSO",
    'komplexo.instagram': "Ver o Komplexo no Instagram",
    'komplexo.status.text': "As stories estão a ser publicadas desde dezembro de 2026. Os resultados do Instagram Insights vão ser acrescentados quando houver alguns meses para comparar.",
    'komplexo.facts.tools': "Ferramentas",
    'komplexo.facts.toolsValue': "HTML/CSS com o Claude (com IA) · Illustrator · ffmpeg, OpenCV",
    'komplexo.sel.eyebrow': "04 — STORIES EM DESTAQUE",
    'komplexo.sel.title': "Seis stories, seis ideias",
    'komplexo.sel.text': "Frases curtas, um jogo de palavras quando dá e o leitor tratado por «tu» - muitas vezes com uma pergunta, para puxar respostas e sondagens nas stories. Clica numa story para a ver maior.",
    'komplexo.sel.x56.name': "Grinalda",
    'komplexo.sel.x56.text': "A garrafeira com a grinalda, num tratamento quente com brilho nas luzinhas. A frase foi escolhida depois de três versões (ver Processo).",
    'komplexo.sel.x53c.name': "Portal",
    'komplexo.sel.x53c.text': "A foto recortada com precisão entre os dois pilares iluminados, com uma máscara na passagem - um de três enquadramentos (Pilares, Portal, Passagem).",
    'komplexo.sel.x61.name': "Quem guarda a sala",
    'komplexo.sel.x61.text': "A escultura de gorila com o anel de néon azul: um toque de humor para pedir reservas de grupo para a sala reservada.",
    'komplexo.sel.x57.name': "Postal de Natal",
    'komplexo.sel.x57.text': "A foto passa a postal de Natal sobre fundo creme, com um selo circular bordeaux com as datas de abertura das festas.",
    'komplexo.sel.m01.name': "DJ Mikas · Equalizador",
    'komplexo.sel.m01.text': "O estilo musical traduzido em design. O retrato vinha com pouca resolução e foi recortado à mão (denoise, upscale, máscara suavizada); o equalizador foi escolhido entre oito caminhos (ver Processo).",
    'komplexo.sel.h02.name': "Horário das festas",
    'komplexo.sel.h02.text': "Abertos todos os dias, de 21 a 31 de dezembro, exceto na noite de Natal. Começou como agenda, passou a duas semanas e acabou num calendário - repetir «Aberto» em todas as linhas ficava estranho.",
    'komplexo.famG.name': "Avisos e última hora",
    'komplexo.famG.count': "12 stories",
    'komplexo.famG.text': "Fechado hoje, casa cheia, adiado, estamos de volta: avisos prontos com texto de exemplo, para que uma notícia de última hora saia com o mesmo visual em poucos minutos.",
    'komplexo.famG.alt': "Story do Komplexo: um aviso",
    'komplexo.reels.eyebrow': "07 — REELS",
    'komplexo.reels.title': "Duas noites, poucos segundos cada",
    'komplexo.reels.text': "Reels curtos (1080×1920, 30 fps), filmados na própria noite e editados com o mesmo sistema de letras das stories. Os dois acabam da mesma forma: o logótipo e a morada sobem um de cada vez, com um abrandamento suave, sobre o vídeo desfocado e escurecido.",
    'komplexo.reels.esartuna.title': "ESARTuna · 16 de dezembro",
    'komplexo.reels.esartuna.text': "A troca de prendas e o quiz da ESARTuna na Main Room. Aclarado, acelerado a 1,25×, estabilizado e reduzido a três clipes com transições suaves; o texto agradece à tuna e valoriza o espaço. O som é uma gravação da própria tuna, usada com autorização (sou membro), com tratamento e volume mais baixo a partir dos 6 segundos; fecha com o logótipo da ESARTuna.",
    'komplexo.reels.anos80.title': "Anos 80 & Música Latina · 19 de dezembro",
    'komplexo.reels.anos80.text': "12,8 segundos, três clipes estabilizados: a Main Room com as luzes da festa, a preparação do 80s Snowflake Spritz e as luzes no teto. Vai sem som de propósito - a música da festa tem direitos de autor, por isso junta-se uma faixa dos anos 80 pela biblioteca do Instagram, que tem licença.",
    'komplexo.reels.note': "Começam sem som - carrega no play e liga o som no reel da ESARTuna.",
    'komplexo.iter1.title': "Uma foto, três títulos",
    'komplexo.iter2.title': "Da agenda ao calendário",
    'komplexo.iter3.title': "Oito maneiras de desenhar uma noite de DJ",
    'komplexo.chosen': "Escolhida",
    'komplexo.iter.alt': "Uma versão anterior de uma story do Komplexo",
    'komplexo.s6.stepsIntro': "E os passos por que passa cada story:",
    'komplexo.sel.alt': "Uma story do Komplexo em destaque",
    'komplexo.reels.alt': "Reel do Komplexo",
    'meta.komplexo.title': "Komplexo - Ruben Alves",
    'meta.komplexo.desc': "Redes sociais do Komplexo Social Club, em Castelo Branco: fotografia, um sistema de Instagram Stories e um calendário mensal de conteúdos, por Ruben Alves.",
    'about.clients.komplexo': "Komplexo - Instagram",
    'about.clients.komplexoText': "Fotografia, mais de 100 stories, publicações de feed e dois reels, com um calendário diário de conteúdos, para um social club em Castelo Branco - em curso.",
  },
};

/* ---------- Tag vocabulary ----------
   Tags are shared across projects, so they are translated once here
   instead of per project. A tag with no entry is shown as written -
   handy for names that shouldn't be translated (Blender, Game Jam!,
   Geometry Nodes...). The Work page search matches against the tags as
   displayed, so searching works in whichever language is on screen. */
const TAG_TRANSLATIONS = {
  pt: {
    '3D Modelling': 'Modelação 3D',
    'Hard-Surface Modelling': 'Modelação Hard-Surface',
    'Detail': 'Detalhe',
    'Shading & Materials': 'Shading & Materiais',
    '3D Animation': 'Animação 3D',
    'Nature': 'Natureza',
    'Game Asset': 'Asset de Jogo',
    'Environment': 'Ambiente',
    'Procedural Shading': 'Shading Procedural',
    'Interior': 'Interior',
    'University Work': 'Trabalho Académico',
    'Icon Design': 'Design de Ícones',
    'Graphic Design': 'Design Gráfico',
    '3D Printing': 'Impressão 3D',
    'Logo Design': 'Design de Logótipo',
    'Brand Identity': 'Identidade Visual',
    'Social Media': 'Redes Sociais',
    'Video Editing': 'Edição de Vídeo',
    'Photography': 'Fotografia',
    'Content Strategy': 'Estratégia de Conteúdo',
    'Advertising Campaign': 'Campanha Publicitária',
    '3D Effects': 'Efeitos 3D',
    'Product Visualization': 'Visualização de Produto',
    'Lighting': 'Iluminação',
    'Packaging Design': 'Design de Embalagem',
    'Label Design': 'Design de Rótulo',
    'Print Design': 'Design para Impressão',
  },
};

/* ---------- Runtime ----------
   Loaded in <head> on every page, before script.js, so that:
   - <html lang> is correct before anything is painted, and
   - script.js can call I18N.t() straight away when it renders tiles.
   The static copy in the markup is swapped as soon as the DOM is ready. */
const I18N = (function initI18n() {
  const isSupported = (lang) => SUPPORTED_LANGUAGES.includes(lang);

  // localStorage throws in some privacy modes - a language preference is
  // never worth breaking the page over, so every access is guarded.
  function readStoredLanguage() {
    try {
      return window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    } catch {
      return null;
    }
  }
  function storeLanguage(lang) {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      /* preference just won't survive this visit */
    }
  }

  // ?lang= wins (so a link can force a language), then the visitor's
  // saved choice, then what their browser asks for, then English.
  function resolveLanguage() {
    const params = new URLSearchParams(window.location.search);
    const requested = (params.get('lang') || '').toLowerCase();
    if (isSupported(requested)) {
      // Remember it, or the very next click (whose link has no ?lang=)
      // would fall back to the browser language.
      storeLanguage(requested);
      return requested;
    }

    const stored = readStoredLanguage();
    if (isSupported(stored)) return stored;

    for (const tag of navigator.languages || [navigator.language || '']) {
      const base = String(tag).toLowerCase().split('-')[0];
      if (isSupported(base)) return base;
    }
    return DEFAULT_LANGUAGE;
  }

  let current = resolveLanguage();
  document.documentElement.lang = current;

  // ?lang= has done its job once it's been read; drop just that
  // parameter so it doesn't stick to every link that gets shared,
  // while leaving ?id= / ?tab= for the pages that need them.
  (function dropLangParam() {
    const params = new URLSearchParams(window.location.search);
    if (!params.has('lang')) return;
    params.delete('lang');
    const query = params.toString();
    window.history.replaceState({}, '', `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`);
  })();

  function t(key, vars) {
    const dict = TRANSLATIONS[current] || {};
    const value = key in dict ? dict[key] : TRANSLATIONS[DEFAULT_LANGUAGE][key];
    if (value === undefined) return key; // CI fails on this; don't crash the page
    if (!vars) return value;
    return value.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));
  }

  const tTag = (tag) => (TAG_TRANSLATIONS[current] || {})[tag] || tag;

  // Swaps the static copy in the markup. Safe to run repeatedly - it
  // reads the keys off the elements, never off the current text.
  function applyTranslations(root = document) {
    root.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      for (const pair of el.dataset.i18nAttr.split(';')) {
        const [attr, key] = pair.split(':').map((part) => part.trim());
        if (attr && key) el.setAttribute(attr, t(key));
      }
    });
  }

  function syncSwitchButtons() {
    document.querySelectorAll('.lang-switch [data-lang]').forEach((btn) => {
      const isActive = btn.dataset.lang === current;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  function setLanguage(lang) {
    if (!isSupported(lang) || lang === current) return;
    current = lang;
    storeLanguage(lang);
    document.documentElement.lang = lang;
    applyTranslations();
    syncSwitchButtons();
    // script.js listens for this to redraw the parts it built itself
    // (gallery tiles, the project detail page, "back to ..." links).
    document.dispatchEvent(new CustomEvent('i18n:change', { detail: { lang } }));
  }

  function hydrate() {
    applyTranslations();
    syncSwitchButtons();
    document.addEventListener('click', (event) => {
      const btn = event.target.closest('.lang-switch [data-lang]');
      if (btn) setLanguage(btn.dataset.lang);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hydrate);
  else hydrate();

  return {
    t,
    tTag,
    setLanguage,
    applyTranslations,
    get language() {
      return current;
    },
  };
})();
