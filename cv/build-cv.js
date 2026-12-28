// Generator CV-a na bosanskom i engleskom: node build-cv.js <bs|en> <izlaz.docx>
// Izgled kao original iz Worda: A4, Calibri, bordo naslovi, jedna stranica.
const fs = require('fs');
const {
    Document, Packer, Paragraph, TextRun, ExternalHyperlink, TabStopType,
    BorderStyle, LevelFormat, AlignmentType,
} = require('docx');

const MAROON = '800000';
const GREY = '555555';
const SUB = '333333';
const PAGE_W = 11906;          // A4 u DXA
const MARGIN_X = 850;          // 42,5 pt, kao u originalu
const TEXT_W = PAGE_W - 2 * MARGIN_X;
const LINE = 248;              // prored (240 = jednostruki)

const LANG = process.argv[2] || 'bs';
const OUT = process.argv[3] || `Haris-Milavica-CV-${LANG}.docx`;

const URL = {
    mail: 'mailto:haris.milavica.hm@gmail.com',
    info: 'mailto:info@hmcode.ba',
    web: 'https://hmcode.ba',
    portfolio: 'https://harismili.github.io/portfolio/',
    github: 'https://github.com/harismili',
};

const T = {
    bs: {
        title: 'Haris Milavica – CV',
        description: 'Biografija (CV) Harisa Milavice',
        subtitle: 'Mašinski tehničar  |  Student inžinjerske informatike',
        place: 'Vogošća, Sarajevo',
        born: 'Datum rođenja: 01. 02. 1994.',
        now: 'danas',
        h: {
            profile: 'PROFIL', projects: 'PROJEKTI', work: 'RADNO ISKUSTVO',
            education: 'OBRAZOVANJE I CERTIFIKATI', skills: 'VJEŠTINE',
        },
        profile:
            'Mašinski tehničar s više od sedam godina iskustva u proizvodnji i održavanju (CNC obrada, kotlovska ' +
            'postrojenja, elektroinstalacije, mreže i video nadzor). Od 2025. studiram inžinjersku informatiku i pod ' +
            'imenom HMCode samostalno razvijam softver za stvarne potrebe na terenu: semafor za sportske dvorane, ' +
            'rezultate streljane uživo, sistem za evidenciju obilazaka u produkciji i Android alate za CCTV instalatere ' +
            'i električare.',
        projects: [
            {
                title: 'LED Scoreboard', period: ['2026', 'now'],
                meta: ['Dart, Flutter, WebSockets, Kotlin', 'Windows i Android', 'v2.6.0'],
                bullets: [
                    'Operater upravlja mečom s telefona ili računara, a rezultat se uživo prikazuje na LED panelu u dvorani.',
                    'Odbojka, košarka, rukomet i futsal po pravilima FIVB, FIBA, IHF i FIFA; turniri na više terena s PDF izvozom.',
                    'Više operatera preko WebSocketa, rezultat iz e-Scoresheeta, OBS overlay i stream s telefona na YouTube i Facebook.',
                    'Licenca vezana za uređaj, installer i automatska ažuriranja; oko 55.000 linija koda i 274 automatska testa.',
                ],
            },
            {
                title: 'RankArena', period: ['2026', 'now'],
                meta: ['C#, .NET, WPF, WebView2, JavaScript', 'Windows', 'v1.1.0, u upotrebi u Streljačkom klubu Tešanj'],
                bullets: [
                    'Hici sa SIUS elektronskih meta stižu preko agenata s laptopa na stazama i odmah se prikazuju gledaocima.',
                    'Takmičenja po pravilima ISSF: prijave iz Excela, partije, poredak, finale s eliminacijama i rezultati u PDF-u.',
                ],
            },
            {
                title: 'Obilazak', period: ['2026'],
                meta: ['Kotlin, Jetpack Compose, TypeScript, React, Node.js, Firebase', 'Android, web i Windows Server', 'u produkciji, v1.6.0'],
                bullets: [
                    'Evidencija obilazaka NFC tagom za javno preduzeće: aplikacija za radnike i web panel s izvještajima i upozorenjima.',
                    'Node.js servis u preduzeću provjerava čekiranja i rokove; potpisana ažuriranja, podešavanje telefona QR kodom.',
                ],
            },
            {
                title: 'NetCam Toolkit i Fazor', period: ['2026', 'now'],
                meta: ['Kotlin, Jetpack Compose, Hilt, Room, AdMob', 'Android', 'testiranje na Google Playu'],
                bullets: [
                    'NetCam Toolkit: kalkulatori za CCTV instalatere (disk, PoE, pad napona, DORI, UPS, subnet), LAN skener, ONVIF i RTSP.',
                    'Fazor (v1.2.0): od liste strujnih krugova nacrta jednopolnu šemu, sastavnicu i raspored ormara; izvoz u PDF i DXF.',
                ],
            },
        ],
        web: { title: 'Web stranice', tech: 'Astro, Cloudflare Workers, HTML i CSS', period: '2026' },
        work: [
            {
                title: 'Mašinski tehničar, rukovodilac kotlovskog postrojenja', org: 'JP „ONSA“ d.o.o. Sarajevo',
                period: '2019 – 2024, 2025 – danas',
                bullets: [
                    'Vođenje kotlovskog postrojenja i održavanje elektroinstalacija visokog i niskog napona.',
                    'Održavanje sistema za naplatu parkinga i sportske dvorane s pratećom infrastrukturom.',
                    'Održavanje servera, internet i telefonske mreže te video nadzora.',
                    'Raspoređivanje radnih aktivnosti i smjena tima održavanja u koordinaciji s menadžmentom.',
                ],
            },
            {
                title: 'Mašinski tehničar', org: 'NIS Pretis d.d. Vogošća', period: '2017 – 2019',
                bullets: [
                    'Rad na CNC mašinama za mehaničku obradu te na hidrauličnim i mehaničkim presama za kovanje.',
                    'Učešće u većini faza proizvodnje, od poluproizvoda do gotovog proizvoda.',
                ],
            },
        ],
        education: [
            { title: 'Inžinjerska informatika', org: 'Fakultet za tehničke studije', period: '2025 – danas' },
            { title: 'Mašinski tehničar (SSS, IV stepen)', org: 'Srednjoškolski centar Vogošća', period: '2008 – 2012' },
        ],
        certTitle: 'Certifikati',
        certs: [
            'Uvjerenje za sigurno rukovanje kotlovskim postrojenjima',
            'Certificirani korisnik SIUS sistema za elektronsko mjerenje rezultata (ISSF)',
        ],
        skills: [
            ['Programiranje', 'Dart i Flutter (napredno), Kotlin i Jetpack Compose, C# i .NET, TypeScript i React, Node.js, Firebase'],
            ['Alati i objava', 'Git i GitHub, automatski testovi (flutter_test, JUnit, xUnit, Vitest), Google Play Console, Inno Setup'],
            ['Uredski alati', 'Microsoft Excel (napredno: složene logičke i ugniježđene IFS formule), Word, PowerPoint'],
            ['Tehničko', 'održavanje računara, mreža i video nadzora, CNC obrada, kotlovska postrojenja, elektroinstalacije'],
            ['Lične', 'komunikacija i timski rad, koordinacija tima i smjena, brzo rješavanje problema'],
            ['Jezici', 'bosanski (maternji), engleski (B2)'],
        ],
    },
    en: {
        title: 'Haris Milavica – CV',
        description: 'Curriculum vitae of Haris Milavica',
        subtitle: 'Mechanical Technician  |  Engineering Informatics Student',
        place: 'Vogošća, Sarajevo',
        born: 'Date of birth: 1 February 1994',
        now: 'present',
        h: {
            profile: 'PROFILE', projects: 'PROJECTS', work: 'WORK EXPERIENCE',
            education: 'EDUCATION AND CERTIFICATES', skills: 'SKILLS',
        },
        profile:
            'Mechanical technician with more than seven years in manufacturing and maintenance (CNC machining, boiler ' +
            'plants, electrical installations, networks and CCTV). Since 2025 I have been studying engineering ' +
            'informatics and, under the name HMCode, I independently build software for real needs in the field: a ' +
            'scoreboard for sports halls, live results for shooting ranges, a guard tour system in production, and ' +
            'Android tools for CCTV installers and electricians.',
        projects: [
            {
                title: 'LED Scoreboard', period: ['2026', 'now'],
                meta: ['Dart, Flutter, WebSockets, Kotlin', 'Windows and Android', 'v2.6.0'],
                bullets: [
                    'The operator runs the match from a phone or PC, and the score is shown live on the LED panel in the hall.',
                    'Volleyball, basketball, handball and futsal under FIVB, FIBA, IHF and FIFA rules; multi-court tournaments, PDF export.',
                    'Multiple operators via WebSocket, e-Scoresheet feed, OBS overlay, phone streaming to YouTube and Facebook.',
                    'Device-bound licensing, installer and automatic updates; about 55,000 lines of code and 274 automated tests.',
                ],
            },
            {
                title: 'RankArena', period: ['2026', 'now'],
                meta: ['C#, .NET, WPF, WebView2, JavaScript', 'Windows', 'v1.1.0, in use at Shooting Club Tešanj'],
                bullets: [
                    'Shots from SIUS electronic targets arrive through agents on the lane laptops and are shown to spectators instantly.',
                    'Competitions under ISSF rules: entries from Excel, relays, ranking, finals with eliminations and results in PDF.',
                ],
            },
            {
                title: 'Obilazak', period: ['2026'],
                meta: ['Kotlin, Jetpack Compose, TypeScript, React, Node.js, Firebase', 'Android, web and Windows Server', 'in production, v1.6.0'],
                bullets: [
                    'Guard tour system for a public company: workers check in with NFC tags; a web panel shows reports and alerts.',
                    'A Node.js service on the company server validates check-ins and deadlines; signed updates, phone setup by QR code.',
                ],
            },
            {
                title: 'NetCam Toolkit and Fazor', period: ['2026', 'now'],
                meta: ['Kotlin, Jetpack Compose, Hilt, Room, AdMob', 'Android', 'testing on Google Play'],
                bullets: [
                    'NetCam Toolkit: calculators for CCTV installers (storage, PoE, voltage drop, DORI, UPS), LAN scanner, ONVIF, RTSP.',
                    'Fazor (v1.2.0): turns a list of circuits into a single-line diagram, bill of materials and panel layout; PDF and DXF export.',
                ],
            },
        ],
        web: { title: 'Websites', tech: 'Astro, Cloudflare Workers, HTML and CSS', period: '2026' },
        work: [
            {
                title: 'Mechanical Technician, Boiler Plant Supervisor', org: 'JP „ONSA“ d.o.o. Sarajevo',
                period: '2019 – 2024, 2025 – present',
                bullets: [
                    'Running the boiler plant and maintaining high- and low-voltage electrical installations.',
                    'Maintaining the parking payment system and the sports hall with its supporting infrastructure.',
                    'Maintaining servers, the internet and telephone network, and video surveillance.',
                    'Scheduling work and shifts of the maintenance team in coordination with management.',
                ],
            },
            {
                title: 'Mechanical Technician', org: 'NIS Pretis d.d. Vogošća', period: '2017 – 2019',
                bullets: [
                    'Operating CNC machines for machining, and hydraulic and mechanical forging presses.',
                    'Involved in most stages of production, from semi-finished parts to the finished product.',
                ],
            },
        ],
        education: [
            { title: 'Engineering Informatics', org: 'Faculty of Technical Studies', period: '2025 – present' },
            { title: 'Mechanical Technician (secondary school, level IV)', org: 'Secondary School Centre Vogošća', period: '2008 – 2012' },
        ],
        certTitle: 'Certificates',
        certs: [
            'Certificate for the safe operation of boiler plants',
            'Certified user of the SIUS electronic scoring system (ISSF)',
        ],
        skills: [
            ['Programming', 'Dart & Flutter (advanced), Kotlin & Jetpack Compose, C# & .NET, TypeScript & React, Node.js, Firebase'],
            ['Tools and release', 'Git & GitHub, automated tests (flutter_test, JUnit, xUnit, Vitest), Google Play Console, Inno Setup'],
            ['Office', 'Microsoft Excel (advanced: complex logical and nested IFS formulas), Word, PowerPoint'],
            ['Technical', 'maintenance of computers, networks and CCTV, CNC machining, boiler plants, electrical installations'],
            ['Personal', 'communication and teamwork, coordinating the team and shifts, quick problem solving'],
            ['Languages', 'Bosnian (native), English (B2)'],
        ],
    },
}[LANG];

const sp = (before, after) => ({ before, after, line: LINE });
const sep = (size = 20) => new TextRun({ text: '  ·  ', color: '999999', size });
const link = (text, url, size = 20) => new ExternalHyperlink({
    link: url,
    children: [new TextRun({ text, color: MAROON, size })],
});
const period = (p) => (p.length > 1 ? `${p[0]} – ${T[p[1]] || p[1]}` : p[0]);

const heading = (text) => new Paragraph({
    spacing: { before: 150, after: 80 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: MAROON, space: 3 } },
    keepNext: true,
    children: [new TextRun({ text, bold: true, size: 22, color: MAROON, characterSpacing: 40 })],
});

// Naslov stavke: podebljano ime, opcionalno " — organizacija", period poravnat desno
const entry = (title, org, when, before = 80) => new Paragraph({
    spacing: sp(before, 0),
    keepNext: true,
    tabStops: [{ type: TabStopType.RIGHT, position: TEXT_W }],
    children: [
        new TextRun({ text: title, bold: true }),
        ...(org ? [new TextRun({ text: ` — ${org}` })] : []),
        new TextRun({ text: `\t${when}`, color: '444444' }),
    ],
});

// Red ispod naslova: tehnologije · platforme · stanje (kurziv)
const meta = (parts) => new Paragraph({
    spacing: sp(10, 20),
    keepNext: true,
    children: parts.flatMap((p, i) => [
        ...(i ? [sep(19)] : []),
        new TextRun({ text: p, italics: true, size: 19, color: GREY }),
    ]),
});

const bullet = (text) => new Paragraph({
    numbering: { reference: 'bullets', level: 0 },
    spacing: { before: 0, after: 20, line: LINE },
    children: [new TextRun(text)],
});

const skill = ([label, text]) => new Paragraph({
    spacing: { before: 0, after: 30, line: LINE },
    children: [new TextRun({ text: `${label}: `, bold: true }), new TextRun(text)],
});

const doc = new Document({
    creator: 'Haris Milavica',
    title: T.title,
    description: T.description,
    styles: {
        default: {
            document: {
                run: { font: 'Calibri', size: 20 },
                paragraph: { spacing: { line: LINE } },
            },
        },
    },
    numbering: {
        config: [{
            reference: 'bullets',
            levels: [{
                level: 0,
                format: LevelFormat.BULLET,
                text: '•',
                alignment: AlignmentType.LEFT,
                style: {
                    paragraph: { indent: { left: 340, hanging: 220 } },
                    run: { color: MAROON },
                },
            }],
        }],
    },
    sections: [{
        properties: {
            page: {
                size: { width: PAGE_W, height: 16838 },
                margin: { top: 640, bottom: 520, left: MARGIN_X, right: MARGIN_X },
            },
        },
        children: [
            new Paragraph({
                spacing: { before: 0, after: 40, line: 240 },
                children: [new TextRun({ text: 'Haris Milavica', bold: true, size: 46, color: MAROON })],
            }),
            new Paragraph({
                spacing: { before: 0, after: 60 },
                children: [new TextRun({ text: T.subtitle, size: 24, color: SUB })],
            }),
            new Paragraph({
                spacing: { before: 0, after: 20 },
                children: [
                    new TextRun(T.place), sep(),
                    link('haris.milavica.hm@gmail.com', URL.mail), sep(),
                    link('info@hmcode.ba', URL.info), sep(),
                    new TextRun(T.born),
                ],
            }),
            new Paragraph({
                spacing: { before: 0, after: 0 },
                children: [
                    new TextRun('Web: '), link('hmcode.ba', URL.web), sep(),
                    new TextRun('Portfolio: '), link('harismili.github.io/portfolio', URL.portfolio), sep(),
                    new TextRun('GitHub: '), link('github.com/harismili', URL.github),
                ],
            }),

            heading(T.h.profile),
            new Paragraph({ spacing: { before: 0, after: 0, line: LINE }, children: [new TextRun(T.profile)] }),

            heading(T.h.projects),
            ...T.projects.flatMap((p, i) => [
                entry(p.title, null, period(p.period), i ? 80 : 0),
                meta(p.meta),
                ...p.bullets.map(bullet),
            ]),
            new Paragraph({
                spacing: sp(80, 0),
                tabStops: [{ type: TabStopType.RIGHT, position: TEXT_W }],
                children: [
                    new TextRun({ text: T.web.title, bold: true }), sep(),
                    new TextRun({ text: T.web.tech, italics: true, size: 19, color: GREY }), sep(19),
                    link('hmcode.ba', URL.web), sep(19),
                    link('harismili.github.io/portfolio', URL.portfolio),
                    new TextRun({ text: `\t${T.web.period}`, color: '444444' }),
                ],
            }),

            heading(T.h.work),
            ...T.work.flatMap((w, i) => [entry(w.title, w.org, w.period, i ? 80 : 0), ...w.bullets.map(bullet)]),

            heading(T.h.education),
            ...T.education.map((e, i) => entry(e.title, e.org, e.period, i ? 50 : 0)),
            new Paragraph({
                spacing: sp(80, 20),
                keepNext: true,
                children: [new TextRun({ text: T.certTitle, bold: true })],
            }),
            ...T.certs.map(bullet),

            heading(T.h.skills),
            ...T.skills.map(skill),
        ],
    }],
});

Packer.toBuffer(doc).then((buf) => {
    fs.writeFileSync(OUT, buf);
    console.log('napisano', OUT);
});
