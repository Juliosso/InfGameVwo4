// ============================================================================
// VRAGENLIJSTEN PER NIVEAU (E1, C1-2 & C4) & SHUFFLE-/HASH-LOGICA
// ============================================================================

const vragenPerNiveau = {
    makkelijk: [
        // Soorten computers & Hardware - E1 H3 & H4 (3)
        {
            cat: "Hardware & Computers",
            q: "V1: Welke computer is gebouwd voor extreme rekensnelheid bij weersvoorspellingen?",
            a: [
                "Een personal computer",
                "Een embedded system",
                "Een supercomputer",
                "Een standaard server"
            ],
            correct: 2
        },
        {
            cat: "Hardware & Computers",
            q: "V2: Welk geheugen raakt zijn inhoud kwijt zodra de computer uitgaat?",
            a: [
                "RAM (werkgeheugen)",
                "ROM (opstartgeheugen)",
                "SSD (solid state disk)",
                "HDD (hard disk drive)"
            ],
            correct: 0
        },
        {
            cat: "Hardware & Computers",
            q: "V3: Welk onderdeel is een actuator die een fysieke actie uitvoert?",
            a: [
                "Een lichtsensor in een scherm",
                "Een microfoon in een telefoon",
                "Een warmtesensor op een chip",
                "Een trilmotor in een telefoon"
            ],
            correct: 3
        },

        // Software & Drielagenmodel - E1 H1, H2 & H5 (3)
        {
            cat: "Software & Lagenmodel",
            q: "V4: Uit welke drie lagen bestaat het drielagenmodel?",
            a: [
                "Hardware, internet en software",
                "Fysiek, logisch en toepassingen",
                "Invoer, verwerking en uitvoer",
                "Client, server en webservice"
            ],
            correct: 1
        },
        {
            cat: "Software & Lagenmodel",
            q: "V5: Welke software zorgt dat het besturingssysteem een printer kan aansturen?",
            a: [
                "Een emulator",
                "Een browser",
                "Een driver",
                "Een firewall"
            ],
            correct: 2
        },
        {
            cat: "Software & Lagenmodel",
            q: "V6: Wat is een voorbeeld van standaardsoftware voor een groot publiek?",
            a: [
                "De aangiftesoftware van de Belastingdienst",
                "Het eigen ontwerpsysteem van IKEA",
                "Een tekstverwerker zoals Microsoft Word",
                "Een speciaal geschreven kassasysteem"
            ],
            correct: 2
        },

        // Datacommunicatie - E1 H6 (3)
        {
            cat: "Datacommunicatie",
            q: "V7: Wat is een LAN (Local Area Network)?",
            a: [
                "Een netwerk binnen één gebouw of beperkte ruimte",
                "Een netwerk dat meerdere steden of landen verbindt",
                "Een programma dat webadressen omzet naar nummers",
                "Een protocol voor het versturen van e-mailberichten"
            ],
            correct: 0
        },
        {
            cat: "Datacommunicatie",
            q: "V8: Welke kabel verstuurt data via lichtsignalen voor maximale snelheid?",
            a: [
                "Een UTP-koperkabel",
                "Een STP-koperkabel",
                "Een stroomnetkabel",
                "Een glasvezelkabel"
            ],
            correct: 3
        },
        {
            cat: "Datacommunicatie",
            q: "V9: Wat doet DNS wanneer je een website-adres (URL) intypt?",
            a: [
                "Het zoekt het bijbehorende IP-adres op",
                "Het versleutelt het verkeer naar de site",
                "Het blokkeert malware op de internetlijn",
                "Het versterkt het draadloze wifisignaal"
            ],
            correct: 0
        },

        // Informatie, Data & Big Data - C1-2 (3)
        {
            cat: "Informatie & Big Data",
            q: "V10: Wat ontstaat er wanneer een informatiesysteem data verwerkt?",
            a: [
                "Hardware",
                "Informatie",
                "Metadata",
                "Compressie"
            ],
            correct: 1
        },
        {
            cat: "Informatie & Big Data",
            q: "V11: Met welke software beheer en raadpleeg je een database?",
            a: [
                "Een NIC",
                "Een DNS",
                "Een LAN",
                "Een DBMS"
            ],
            correct: 3
        },
        {
            cat: "Informatie & Big Data",
            q: "V12: Wat betekent 'correlatie' bij data-analyse?",
            a: [
                "Het verwijderen van dubbele gegevens",
                "Het opslaan van bestanden in de cloud",
                "De samenhang tussen verschillende data",
                "De snelheid waarmee data binnenkomt"
            ],
            correct: 2
        },

        // Beeld, Geluid & Compressie - C4 (3)
        {
            cat: "Beeld, Geluid & Compressie",
            q: "V13: Hoe slaat een bitmapafbeelding een beeld op?",
            a: [
                "Door vormen, maten en locaties te beschrijven",
                "Door iedere losse pixel apart op te slaan",
                "Door alleen veranderingen per frame te bewaren",
                "Door geluidsgolven om te zetten in kleuren"
            ],
            correct: 1
        },
        {
            cat: "Beeld, Geluid & Compressie",
            q: "V14: In welke eenheid wordt de sample rate van geluid uitgedrukt?",
            a: [
                "In Hertz (Hz)",
                "In Bytes (B)",
                "In Pixels (px)",
                "In MIPS (ips)"
            ],
            correct: 0
        },
        {
            cat: "Beeld, Geluid & Compressie",
            q: "V15: Waaraan zie je meestal welk bestandsformaat een bestand heeft?",
            a: [
                "Aan de datum van het bestand",
                "Aan de extensie van de naam",
                "Aan de grootte in kilobytes",
                "Aan de map op de harde schijf"
            ],
            correct: 1
        }
    ],

    gemiddeld: [
        // Soorten computers & Hardware - E1 H3 & H4 (3)
        {
            cat: "Hardware & Computers",
            q: "V1: Wat is het belangrijkste verschil tussen een supercomputer en een mainframe?",
            a: [
                "Supercomputer draait op accu's; mainframe werkt alleen op glasvezel",
                "Supercomputer verwerkt pintransacties; mainframe maakt weerberichten",
                "Supercomputer focust op rekensnelheid; mainframe op betrouwbaarheid",
                "Supercomputer is voor één gebruiker; mainframe is voor het thuisnetwerk"
            ],
            correct: 2
        },
        {
            cat: "Hardware & Computers",
            q: "V2: Wat beschrijft de Wet van Moore?",
            a: [
                "Het aantal transistors op een chip verdubbelt elke twee jaar",
                "De grootte van een harde schijf halveert ongeveer elke twee jaar",
                "De snelheid van glasvezel verdubbelt automatisch elk nieuw jaar",
                "Het stroomverbruik van een server daalt elk jaar met de helft"
            ],
            correct: 0
        },
        {
            cat: "Hardware & Computers",
            q: "V3: Wat is het verschil tussen verwerkingssnelheid en kloksnelheid van een CPU?",
            a: [
                "Verwerkingssnelheid in Hz; kloksnelheid in mips",
                "Verwerkingssnelheid in mips; kloksnelheid in Hz",
                "Verwerkingssnelheid in GB; kloksnelheid in kbps",
                "Verwerkingssnelheid in bits; kloksnelheid in kHz"
            ],
            correct: 1
        },

        // Software & Drielagenmodel - E1 H1, H2 & H5 (3)
        {
            cat: "Software & Lagenmodel",
            q: "V4: Wat is het verschil tussen een emulator en een virtuele machine?",
            a: [
                "Emulator beheert de harde schijf; VM vertaalt opdrachten naar GPU",
                "Emulator is voor webhosting; VM is alleen bedoeld voor oude games",
                "Emulator is gratis open source; VM vereist altijd een dure licentie",
                "Emulator bootst ander apparaat na; VM draait extra pc op één pc"
            ],
            correct: 3
        },
        {
            cat: "Software & Lagenmodel",
            q: "V5: Welke interface gebruik je bij commando's zoals `dir` en `cd`?",
            a: [
                "Een GUI (Graphical User Interface)",
                "Een VUI (Voice User Interface)",
                "Een CLI (Command Line Interface)",
                "Een API (Application Interface)"
            ],
            correct: 2
        },
        {
            cat: "Software & Lagenmodel",
            q: "V6: Microsoft Word start niet op, terwijl andere apps wel werken. Welke laag faalt?",
            a: [
                "De fysieke laag",
                "De logische laag",
                "De toepassingenlaag",
                "De netwerklaag"
            ],
            correct: 2
        },

        // Datacommunicatie - E1 H6 (3)
        {
            cat: "Datacommunicatie",
            q: "V7: Wat is het verschil tussen een MAC-adres en een IP-adres?",
            a: [
                "Een MAC-adres wisselt per netwerk; een IP-adres staat vast op de NIC",
                "Een MAC-adres staat vast op de NIC; een IP-adres wisselt per netwerk",
                "Een MAC-adres is alleen voor Apple; een IP-adres is voor Windows",
                "Een MAC-adres werkt op internet; een IP-adres werkt alleen offline"
            ],
            correct: 1
        },
        {
            cat: "Datacommunicatie",
            q: "V8: Waarom gebruiken we tegenwoordig IPv6 naast IPv4?",
            a: [
                "IPv4 werkt alleen via koperen kabels en niet op wifi",
                "IPv4 heeft te weinig unieke adressen voor het internet",
                "IPv4 kan geen domeinnamen via DNS meer doorsturen",
                "IPv4 ondersteunt geen versleuteld verkeer via HTTPS"
            ],
            correct: 1
        },
        {
            cat: "Datacommunicatie",
            q: "V9: Wat is het verschil tussen een switch en een router?",
            a: [
                "Een switch versterkt het wifisignaal; een router zet URL's om in IP's",
                "Een switch verbindt twee landen; een router verbindt muis en toetsenbord",
                "Een switch stuurt e-mails door; een router controleert op computervirussen",
                "Een switch verbindt apparaten in een LAN; een router verbindt netwerken"
            ],
            correct: 3
        },

        // Informatie, Data & Big Data - C1-2 (3)
        {
            cat: "Informatie & Big Data",
            q: "V10: Waarom gebruiken apps een webservice in plaats van directe toegang tot een DBMS?",
            a: [
                "Voor makkelijkere uitwisseling en een extra beveiligingslaag",
                "Omdat een DBMS geen gegevens kan opslaan voor mobiele apps",
                "Zodat gebruikers zelf direct tabellen kunnen verwijderen",
                "Omdat JSON-bestanden anders niet over wifi verstuurd worden"
            ],
            correct: 0
        },
        {
            cat: "Informatie & Big Data",
            q: "V11: Welk verschil tussen JSON en XML klopt?",
            a: [
                "JSON is ouder en bevat alleen tekst; XML is compacter en sneller",
                "JSON wordt gebruikt voor afbeeldingen; XML is bedoeld voor geluid",
                "JSON is nieuwer, lichter en herkent getallen; XML is uitgebreider",
                "JSON werkt uitsluitend offline; XML werkt alleen bij een webservice"
            ],
            correct: 2
        },
        {
            cat: "Informatie & Big Data",
            q: "V12: Een vliegmaatschappij schat in hoeveel stoelen morgen leeg blijven. Welke big-data-categorie is dit?",
            a: [
                "Beschrijven",
                "Adviseren",
                "Archiveren",
                "Voorspellen"
            ],
            correct: 3
        },

        // Beeld, Geluid & Compressie - C4 (3)
        {
            cat: "Beeld, Geluid & Compressie",
            q: "V13: Waarom is een vectorafbeelding geschikter voor een logo dan voor een foto?",
            a: [
                "Een vector blijft scherp bij inzoomen en legt concrete vormen vast",
                "Een vector slaat elke pixel apart op en gebruikt meer opslagruimte",
                "Een vector laat hoge kleurtonen weg en past alleen bij veel schaduw",
                "Een vector bestaat uit losse frames en kan alleen bewegen op internet"
            ],
            correct: 0
        },
        {
            cat: "Beeld, Geluid & Compressie",
            q: "V14: Wat is het verschil tussen lossless en lossy compressie?",
            a: [
                "Lossless werkt alleen op video; lossy werkt alleen op tekst",
                "Lossless laat geen enkel detail weg; lossy verwijdert details",
                "Lossless maakt bestanden groter; lossy maakt bestanden kleiner",
                "Lossless gebruikt een zip-sleutel; lossy gebruikt een vector"
            ],
            correct: 1
        },
        {
            cat: "Beeld, Geluid & Compressie",
            q: "V15: Hoe bespaart videocompressie de meeste opslagruimte tussen frames?",
            a: [
                "Door elk tweede geluidsfragment volledig uit de video te verwijderen",
                "Door alle losse pixels van het beeld om te zetten naar een XML-lijst",
                "Door de resolutie van het hele filmpje automatisch te verdubbelen",
                "Door alleen de veranderingen tussen opeenvolgende frames op te slaan"
            ],
            correct: 3
        }
    ],

    moeilijk: [
        // Soorten computers & Hardware - E1 H3 & H4 (3)
        {
            cat: "Hardware & Computers",
            q: "V1: Welke computer gebruikt MPP (Massive Parallel Processing) om één groot probleem op te delen?",
            a: [
                "Een supercomputer",
                "Een mainframe",
                "Een webserver",
                "Een embedded system"
            ],
            correct: 0
        },
        {
            cat: "Hardware & Computers",
            q: "V2: Hoe versnelt pipelining de werking van een processor?",
            a: [
                "Door de kloksnelheid tijdelijk boven de limiet te verhogen",
                "Door deelinstructies (fetch, decode, execute) parallel te verwerken",
                "Door alle openstaande bestanden tijdelijk naar de SSD te kopiëren",
                "Door extra kernen uit het werkgeheugen aan de CPU toe te voegen"
            ],
            correct: 1
        },
        {
            cat: "Hardware & Computers",
            q: "V3: Wat is het verschil tussen een multicoreprocessor en een multiprocessorsysteem?",
            a: [
                "Multicore draait op meerdere computers; multiprocessor op één moederbord",
                "Multicore voert één taak tegelijk uit; multiprocessor gebruikt pipelining",
                "Multicore heeft meerdere kernen op één chip; multiprocessor meerdere chips",
                "Multicore gebruikt alleen ROM-geheugen; multiprocessor gebruikt veel RAM"
            ],
            correct: 2
        },

        // Software & Drielagenmodel - E1 H1, H2 & H5 (3)
        {
            cat: "Software & Lagenmodel",
            q: "V4: Een muis werkt niet op jouw laptop, maar wel op een andere laptop. Welke laag is het meest waarschijnlijk?",
            a: [
                "De toepassingenlaag (een losse app)",
                "De logische laag (OS of driver)",
                "De fysieke laag van de muis zelf",
                "De webservice van de fabrikant"
            ],
            correct: 1
        },
        {
            cat: "Software & Lagenmodel",
            q: "V5: Welk voorbeeld laat een software-interface (API) tussen twee programma's zien?",
            a: [
                "Een USB-C kabel tussen een laptop en een extern beeldscherm",
                "Een gebruiker die via een VUI een spraakopdracht aan de auto geeft",
                "Een systeembeheerder die met `notepad` een tekstbestand opent",
                "De Buienradar-app die op de achtergrond weerdata ophaalt bij een server"
            ],
            correct: 3
        },
        {
            cat: "Software & Lagenmodel",
            q: "V6: In bestandsbeheer staat één bestand op adres 0 (grootte 4, volgende 10) en adres 10 (grootte 3). Waarom?",
            a: [
                "Het bestand staat verspreid over vrije blokken en het OS houdt dit bij",
                "Het bestand is twee keer opgeslagen om een veilige back-up te maken",
                "Het bestand is te groot voor het RAM en wordt in de CPU bewaard",
                "Het bestand is met lossy compressie verkleind naar twee losse mappen"
            ],
            correct: 0
        },

        // Datacommunicatie - E1 H6 (3)
        {
            cat: "Datacommunicatie",
            q: "V7: Waarom is het geen probleem dat veel thuisnetwerken hetzelfde private IP-adres `192.168.1.10` gebruiken?",
            a: [
                "Omdat IPv6 alle dubbele IPv4-adressen automatisch omzet in een MAC-adres",
                "Omdat een switch elk netwerk wereldwijd een eigen tijdelijk huisnummer geeft",
                "Omdat private adressen alleen binnen het eigen LAN gelden en niet op internet",
                "Omdat DNS het private adres vervangt door het serienummer van de router"
            ],
            correct: 2
        },
        {
            cat: "Datacommunicatie",
            q: "V8: Welk deel van `www.developer.apple.com` is het secondlevel domain?",
            a: [
                "`www.`",
                "`developer.`",
                "`.com`",
                "`apple`"
            ],
            correct: 3
        },
        {
            cat: "Datacommunicatie",
            q: "V9: Je wilt een sensor 1,5 km verderop met lage kosten kleine metingen laten sturen. Welke techniek past?",
            a: [
                "Bluetooth",
                "LoRaWAN",
                "5 GHz Wifi",
                "Twisted-pair"
            ],
            correct: 1
        },

        // Informatie, Data & Big Data - C1-2 (3)
        {
            cat: "Informatie & Big Data",
            q: "V10: In een klantendatabase staan twee verschillende adressen voor dezelfde persoon. Welk dataprobleem is dit?",
            a: [
                "Incomplete data",
                "Overcomplete data",
                "Tegenstrijdige data",
                "Representatieve data"
            ],
            correct: 2
        },
        {
            cat: "Informatie & Big Data",
            q: "V11: Wat betekent de uitspraak \"If you are not paying for the product, you are the product\"?",
            a: [
                "Gratis diensten verdienen vaak geld door jouw persoonlijke data te benutten",
                "Gratis software is altijd gemaakt door een stichting zonder enig winstoogmerk",
                "Gratis apps bevatten altijd minder opslagruimte en werken zonder webservice",
                "Gratis websites slaan nooit gegevens op vanwege de strenge regels van de AVG"
            ],
            correct: 0
        },
        {
            cat: "Informatie & Big Data",
            q: "V12: Een sporthorloge meet je hartslag en een server logt inlogpogingen. Wat zijn dit in een informatiesysteem?",
            a: [
                "Verschillende vormen van uitvoer na data-analyse",
                "Verschillende protocollen om e-mail te versturen",
                "Verschillende bestandsformaten voor compressie",
                "Verschillende bronnen waarmee data wordt verkregen"
            ],
            correct: 3
        },

        // Beeld, Geluid & Compressie - C4 (3)
        {
            cat: "Beeld, Geluid & Compressie",
            q: "V13: Een geluidsfragment heeft een sample rate van 44,1 kHz. Wat is volgens de vuistregel de maximale toonhoogte?",
            a: [
                "Ongeveer 44 kHz",
                "Ongeveer 88 kHz",
                "Ongeveer 22 kHz",
                "Ongeveer 16 kHz"
            ],
            correct: 2
        },
        {
            cat: "Beeld, Geluid & Compressie",
            q: "V14: Een rij pixels wordt opgeslagen als \"3× groen, 4× blauw\" in plaats van elke pixel apart. Welke compressie is dit?",
            a: [
                "Lossy compressie op afbeeldingen",
                "Lossless compressie op afbeeldingen",
                "Vectorcompressie op afbeeldingen",
                "Bitratecompressie op afbeeldingen"
            ],
            correct: 1
        },
        {
            cat: "Beeld, Geluid & Compressie",
            q: "V15: Hoe maakt MP3 een muziekbestand veel kleiner terwijl je nauwelijks verschil hoort?",
            a: [
                "Door herhalende geluidsgolven samen te vatten zonder ook maar één detail te missen",
                "Door alle geluidsgolven om te zetten in wiskundige vectoren met vorm en locatie",
                "Door de muziek eerst als archiefbestand in te pakken met de extensie .zip of .rar",
                "Door tonen boven 16 kHz weg te laten bij afleiding en de bitrate te verlagen"
            ],
            correct: 3
        }
    ]
};

// Schudt een kopie van een array in willekeurige volgorde (Fisher-Yates shuffle)
function shuffleArray(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

// Koppelt de willekeurig geschudde vragen aan de 15 vraagposities op het speelveld
function loadQuestionsForDifficulty(niveau) {
    const origineleLijst = vragenPerNiveau[niveau] || vragenPerNiveau.gemiddeld;
    const geschuddeLijst = shuffleArray(origineleLijst);

    questions = vraagPosities.map((pos, index) => {
        const vraagData = geschuddeLijst[index];
        const schoneVraagTekst = vraagData
            ? `V${index + 1}: ` + vraagData.q.replace(/^V\d+:\s*/, "")
            : "";

        return {
            index: index,
            x: pos.x,
            y: pos.y,
            w: pos.w,
            h: pos.h,
            active: Boolean(vraagData),
            hintUsed: false,
            cat: vraagData ? vraagData.cat : "",
            q: schoneVraagTekst,
            a: vraagData ? [...vraagData.a] : [],
            correct: vraagData ? vraagData.correct : 0,
            answerHash: vraagData
                ? (vraagData.answerHash || hashAnswer(vraagData.q, vraagData.a[vraagData.correct]))
                : ""
        };
    });
}

// Maakt een onleesbare code van de vraag + het antwoord
function hashAnswer(vraagTekst, antwoordTekst) {
    const schoneVraag = vraagTekst.replace(/^V\d+:\s*/, "").trim();
    const input = "vwo4-geheim-93#" + schoneVraag + "|" + antwoordTekst.trim();
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < input.length; i++) {
        const ch = input.charCodeAt(i);
        h1 = Math.imul(h1 ^ ch, 2654435761);
        h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

// Controleert of een gekozen antwoordknop overeenkomt met de opgeslagen hash
function isCorrectAnswer(qObj, ansText) {
    return hashAnswer(qObj.q, ansText) === qObj.answerHash;
}
