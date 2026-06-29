// ==========================================================================
//  AVIGNON — date despre obiective
//  Fiecare obiectiv are: poveste, ce vezi, info practic, link oficial,
//  coordonate, și categoria Wikimedia Commons din care se trag pozele live.
// ==========================================================================

const SCHEDULE_DEFAULT = [
  { id: "horloge",   start: "09:00", end: "09:45" },
  { id: "palais",    start: "09:45", end: "11:50" },
  { id: "notredame", start: "11:50", end: "12:15" },
  { id: "jardin",    start: "12:15", end: "12:50" },
  { id: "pont",      start: "12:50", end: "13:30" },
  { id: "halles",    start: "13:30", end: "14:45" },
  { id: "teinturiers", start: "14:45", end: "16:30" },
  { id: "petitpalais", start: "16:30", end: "17:15" },
  { id: "remparts",  start: "17:15", end: "18:15" }
];

const LANDMARKS = [
  {
    id: "palais",
    n: 1,
    name: "Palatul Papilor",
    sub: "Palais des Papes",
    tag: "Obiectivul central",
    lat: 43.9508521, lng: 4.8076971,
    free: false,
    official: "https://palais-des-papes.com/",
    tickets: "https://www.avignon-tourisme.com/",
    photoQueries: ["Palais des Papes Avignon", "Palais des papes cour Avignon"],
    duration: "1,5–2 ore",
    teaser: "Cel mai mare palat gotic din lume. O clădire în care nu intri — dispari pentru două ore.",
    story: [
      "Stai în Place du Palais și ridici privirea. Fațada nu se termină — urcă, urcă, până simți că zidul se apleacă peste tine. Patru catedrale gotice ar încăpea în volumul lui. Aceasta nu e o clădire pe care o vizitezi; e o clădire în care dispari pentru două ore.",
      "Palatul este, de fapt, două palate lipite. Primul, „Palatul Vechi”, a fost ridicat de Benedict al XII-lea, un fost călugăr cistercian — un om auster, care voia o fortăreață-mănăstire, nu un palat. Liniile lui sunt drepte, severe, fără podoabe. Apoi a venit Clement al VI-lea: un aristocrat rafinat, iubitor de artă și de fast. El a adăugat „Palatul Nou” și a chemat pictori din Italia ca să acopere pereții cu fresce. În aceeași piatră citești două caractere opuse: rigoarea și plăcerea.",
      "Construcția a costat o avere — o bună parte din veniturile întregii Biserici s-au scurs în acești pereți. Era, în același timp, vatican, trezorerie, tribunal și cetate militară. După plecarea papalității la Roma, palatul a fost jefuit secole la rând, transformat chiar în cazarmă, unde soldații răzuiau frescele de pe ziduri ca să le vândă. Ceea ce vezi azi este un supraviețuitor."
    ],
    see: [
      "Peste 25 de săli: curtea de onoare (vara, scena Festivalului de Teatru), marea sală de audiențe, capelele, apartamentele private. Sălile sunt în mare parte goale — dar golul te lasă să simți scara pură a puterii.",
      "Caută „Camera Cerbului” (Chambre du Cerf), pictată cu scene de vânătoare și păduri, și capela Saint-Martial, cu frescele italianului Matteo Giovannetti. La intrare primești gratuit tableta HistoPad: prin realitate augmentată vezi sălile reconstituite ca în secolul al XIV-lea.",
      "Urcă pe terasele superioare: de acolo ai Ronul, podul rupt, stânca Domilor și, în zare, muntele Ventoux. Mulți vizitatori ratează acest panoramă fiindcă nu știu că există."
    ],
    info: [
      ["Program (1 mar – 1 nov)", "zilnic 9:00–19:00; ultima intrare cu 1h înainte"],
      ["Tarif", "adult 14,50 € · redus 11,50 € · 8–17 ani 8 € · sub 8 ani gratuit"],
      ["Durată", "1,5–2 ore · ~500 trepte, încălțăminte confortabilă"],
      ["HistoPad", "inclus gratuit, 7 limbi"],
      ["În 2026–2027", "monument în reamenajare: săli noi din 1 mai 2026, traseu nou"],
      ["Sfat", "rezervă online; intră la 9:00 sau după 16:00 pentru a evita cozile"]
    ]
  },
  {
    id: "pont",
    n: 2,
    name: "Podul Saint-Bénézet",
    sub: "Pont d'Avignon",
    tag: "Podul din cântec",
    lat: 43.9532726, lng: 4.8054063,
    free: false,
    official: "https://www.avignon-pont.com/fr",
    photoQueries: ["Pont Saint-Bénézet Avignon", "Pont Avignon Rhône"],
    duration: "20–30 min",
    teaser: "Patru arcade care pornesc curajos peste Ron și se opresc brusc, în gol. Un pod care nu mai duce nicăieri.",
    story: [
      "„Sur le pont d'Avignon, l'on y danse, l'on y danse…” L-ai fredonat, probabil, fără să știi că podul există cu adevărat. Iată-l: patru arcade care pornesc curajos peste Ron și se opresc brusc, în gol, la mijlocul fluviului.",
      "Legenda spune că un tânăr cioban, Bénézet, a auzit în secolul al XII-lea o voce cerească poruncindu-i să construiască un pod peste Ron. Toți l-au luat în râs — până când a ridicat singur o piatră uriașă, imposibil de mișcat de mai mulți oameni. Minunea a convins orașul. Bénézet a fost sanctificat și îngropat chiar pe pod.",
      "La origine, podul avea aproape 22 de arcade și traversa complet fluviul. Dar Ronul e capricios: secol după secol, viiturile au luat arcadele una câte una. Orașul a renunțat să le mai reconstruiască. Au rămas patru. Ronul a câștigat. Iar cântecul? Probabil pe pod nu se dansa — lumea dansa „sous le pont”, sub el, pe o insulă cu hanuri. „Sub” a devenit „pe”. Așa se nasc legendele."
    ],
    see: [
      "Pășești pe cele patru arcade rămase, până la capătul rupt, deasupra apei. Sus, capela Saint-Bénézet pe două niveluri. Vizita e scurtă, dar simbolul e puternic.",
      "Secret: podul arată cel mai bine de departe — din Jardin des Doms sau de pe malul opus, unde îl prinzi întreg, cu palatul în spate. Noaptea, e iluminat."
    ],
    info: [
      ["Program (1 mar – 1 nov)", "zilnic 9:00–19:00; ultima intrare cu 30 min înainte"],
      ["Bilet combinat", "tarif avantajos Palat + Pod (și variantă cu Grădinile)"],
      ["Durată", "20–30 minute"],
      ["Foto", "cea mai bună imagine din Jardin des Doms sau de pe malul dinspre Villeneuve"]
    ]
  },
  {
    id: "jardin",
    n: 3,
    name: "Grădina Domilor",
    sub: "Jardin des Doms",
    tag: "Balconul verde · gratuit",
    lat: 43.9528428, lng: 4.8076504,
    free: true,
    official: "https://avignon-tourisme.com/activites/le-jardin-du-rocher-des-doms/",
    photoQueries: ["Rocher des Doms Avignon", "Jardin des Doms Avignon"],
    duration: "30 min",
    teaser: "După piatra severă a palatului, urci câteva trepte și totul devine verde. Apoi, terasa — și Ronul întreg sub tine.",
    story: [
      "După piatra severă a palatului, urci câteva trepte și, brusc, totul devine verde. Umbră, apă curgătoare, crapi uriași leneșind într-un bazin, și apoi — terasa. Te apropii de balustradă și sub tine se deschide Ronul întreg, cu podul rupt, cu malul celălalt, cu dealurile albastre în zare. Aici respiri.",
      "Aceasta e cea mai veche parte locuită a Avignonului — stânca Domilor, locul unde s-a născut orașul, cu mult înainte de papi. Grădina de azi, amenajată în stil englezesc în secolul al XIX-lea, e o oază pe care mulți turiști nici nu o știu, fiindcă se ascunde în spatele și deasupra palatului."
    ],
    see: [
      "Locul perfect de pauză la umbră în zilele toride — și vara, în Avignon, sunt multe. De pe terasă ai cea mai frumoasă priveliște asupra podului și a fluviului din tot orașul.",
      "Dacă urci dimineața devreme, la 7:30, ai grădina aproape numai pentru tine, cu cântecul păsărilor pe fundal."
    ],
    info: [
      ["Program", "zilnic ~7:30–20:00 (variază cu sezonul)"],
      ["Tarif", "gratuit"],
      ["De ce", "priveliște, umbră, pauză; lângă ieșirea din palat"]
    ]
  },
  {
    id: "notredame",
    n: 4,
    name: "Catedrala Notre-Dame des Doms",
    sub: "Catedrala romanică",
    tag: "Vecina palatului · gratuit",
    lat: 43.9516103, lng: 4.8074811,
    free: true,
    official: "https://www.metropole.diocese-avignon.fr/",
    photoQueries: ["Cathédrale Notre-Dame des Doms Avignon", "Notre-Dame des Doms Avignon"],
    duration: "20 min",
    teaser: "Lângă uriașul palat gotic stă, modestă, o biserică mult mai veche — cu o Fecioară aurită ce strălucește din tot orașul.",
    story: [
      "Chiar lângă uriașul palat gotic stă, modestă, o biserică mult mai veche. O statuie aurită a Fecioarei strălucește în vârful turnului, vizibilă din tot orașul. Lângă coloșii puterii papale, ea pare mică — dar a fost aici înaintea lor.",
      "Catedrala datează din jurul anului 1150, în stil romanic — mai veche decât palatul cu aproape două secole. Când papii s-au mutat la Avignon, aici se țineau marile ceremonii liturgice. Înăuntru găsești urme de fresce originale pe boltă, un mormânt papal sculptat și o atmosferă de reculegere, în contrast cu fastul de afară."
    ],
    see: [
      "Oprire scurtă și firească: se află exact pe drumul dintre palat și grădină. Statuia aurită din vârf, adăugată în secolul al XIX-lea, cântărește câteva tone.",
      "Intrarea e gratuită. Verifică programul — e închisă lunea și are pauză la prânz."
    ],
    info: [
      ["Tarif", "gratuit"],
      ["Program", "marți–sâmbătă cu pauză de prânz; duminică dimineață; închisă lunea"]
    ]
  },
  {
    id: "petitpalais",
    n: 5,
    name: "Muzeul Petit Palais",
    sub: "Pictură medievală · gratuit",
    tag: "Comoara ascunsă",
    lat: 43.9526764, lng: 4.8065144,
    free: true,
    official: "https://www.petit-palais.org/",
    photoQueries: ["Petit Palais Avignon musée", "Musée Petit Palais Avignon"],
    duration: "40 min",
    teaser: "Una dintre cele mai bune colecții de pictură medievală italiană din afara Italiei. Și, incredibil, intrarea e gratuită.",
    story: [
      "La capătul pieței palatului, într-o clădire care a fost cândva reședința arhiepiscopilor, se ascunde una dintre cele mai bune colecții de pictură medievală italiană din afara Italiei. Și, incredibil, intrarea e gratuită.",
      "Deschis în 1976, muzeul adăpostește o colecție extraordinară de pictură italiană și provensală din secolele XIII–XV: fundaluri de aur, madone, sfinți, inclusiv lucrări din cercul lui Botticelli. Pentru cine iubește Renașterea timpurie, e un loc de vis."
    ],
    see: [
      "Descrierile sunt mai ales în franceză, dar tablourile vorbesc singure.",
      "Alternativă excelentă pentru o zi caniculară: săli răcoroase, liniște, aproape niciun turist. Dacă ai timp în plus, merită cele 40 de minute."
    ],
    info: [
      ["Tarif", "gratuit (colecția permanentă)"],
      ["Program", "10:00–18:00; închis lunea (verifică sezonul)"],
      ["Pentru cine", "iubitorii de pictură medievală; refugiu pe caniculă"]
    ]
  },
  {
    id: "horloge",
    n: 6,
    name: "Place de l'Horloge",
    sub: "Inima caldă a orașului",
    tag: "Salonul în aer liber",
    lat: 43.9492562, lng: 4.806207,
    free: true,
    official: "https://avignon-tourisme.com/",
    photoQueries: ["Place de l'Horloge Avignon", "Hôtel de ville Avignon place"],
    duration: "45 min",
    teaser: "Dacă palatul e capul Avignonului, această piață e inima lui caldă. Aici bate pulsul orașului.",
    story: [
      "Dacă palatul e capul Avignonului, această piață e inima lui caldă. Aici bate pulsul orașului: terase întinse sub platani, un carusel de modă veche care se învârte încet, copii alergând, chelneri purtând tăvi. Aici îți spui: bine, sunt cu adevărat în Provența.",
      "Numele vine de la turnul cu ceas al primăriei. Piața stă pe locul vechiului for roman — căci Avignonul are și un trecut antic, sub stratul medieval. Vii dinspre gară pe Rue de la République, iar piața te primește ca o deschidere de scenă."
    ],
    see: [
      "Locul firesc de unde să-ți începi ziua cu o cafea și un croissant, orientându-te, sau să te întorci seara pentru un apéro.",
      "De aici, palatul e la câțiva pași spre nord."
    ],
    info: [
      ["Tarif", "gratuit; plătești doar cafeaua"],
      ["Cel mai bun moment", "dimineața pentru orientare; seara pentru atmosferă"]
    ]
  },
  {
    id: "halles",
    n: 7,
    name: "Les Halles & Place Pie",
    sub: "Burta orașului",
    tag: "Piața acoperită",
    lat: 43.9476159, lng: 4.810223,
    free: true,
    official: "http://www.avignon-leshalles.com/",
    photoQueries: ["Les Halles Avignon marché", "Halles Avignon mur végétal"],
    duration: "60 min",
    teaser: "Dincolo de un perete viu de plante se ascunde locul preferat al avignonezilor flămânzi.",
    story: [
      "Dincolo de o fațadă acoperită cu un perete viu de plante se ascunde locul preferat al avignonezilor flămânzi: piața acoperită Les Halles. Brânzeturi care miros tare, pâine cu coaja groasă, pește proaspăt, măsline, vin local. Dacă vrei să guști Provența cu adevărat, aici e.",
      "Les Halles e o piață alimentară acoperită, cu tarabe și câteva bistrouri-tejghea unde mănânci pe loc: stridii cu un pahar de vin alb, somon afumat, mâncare gătită de producători locali. Sfatul localnicilor: vino pe la 11:30, comandă un pahar de vin și o farfurie."
    ],
    see: [
      "Piața Place Pie din jur e una dintre zonele cele mai vii ale orașului vechi, mai ales spre seară.",
      "Atenție la program: e o piață de dimineață și închide pe la prânz, iar lunea e închisă."
    ],
    info: [
      ["Program", "marți–duminică ~6:00–14:00; închis lunea"],
      ["Pentru cine", "prânz autentic, produse locale, atmosferă de piață"]
    ]
  },
  {
    id: "teinturiers",
    n: 8,
    name: "Rue des Teinturiers",
    sub: "Strada cu roți de apă",
    tag: "Avignonul secret",
    lat: 43.945002, lng: 4.8139251,
    free: true,
    official: "https://avignon-tourisme.com/",
    photoQueries: ["Rue des Teinturiers Avignon", "Teinturiers Avignon roue"],
    duration: "60–90 min",
    teaser: "O stradă pavată curge de-a lungul unui canal, iar roți de moară din lemn se învârt încet în apă.",
    story: [
      "Lași în urmă monumentalul și intri într-o lume mai mică, mai intimă. O stradă pavată curge de-a lungul unui canal, iar din loc în loc, roți de moară din lemn se învârt încet în apă, ca niște jucării uitate. Platani, cafenele cu mese strâmbe, un aer ușor boem. Acesta e Avignonul de buzunar.",
      "Numele înseamnă „strada vopsitorilor”. Aici, de-a lungul brațului de apă Sorgue, lucrau cândva meșterii care vopseau și imprimau celebrele țesături provensale. Roțile de apă puneau în mișcare atelierele. Astăzi, strada e un loc de plimbare fără grabă: galerii mici, ateliere de artiști, terase umbroase."
    ],
    see: [
      "Nu e un „obiectiv” în sens clasic — e o stare. Mergi încet, oprește-te la o terasă, lasă orașul să curgă pe lângă tine."
    ],
    info: [
      ["Tarif", "gratuit"],
      ["Cel mai bun moment", "după-amiaza târziu, la umbră; plăcut și seara"]
    ]
  },
  {
    id: "remparts",
    n: 9,
    name: "Zidurile & malul Ronului",
    sub: "Remparts & Quai de la Ligne",
    tag: "Centura de piatră",
    lat: 43.9551, lng: 4.8045,
    free: true,
    official: "https://avignon-tourisme.com/",
    photoQueries: ["Remparts Avignon", "Ramparts Avignon walls"],
    duration: "60 min",
    teaser: "Un inel aproape complet de ziduri medievale înconjoară orașul vechi — peste 4 km de piatră ridicată în vremea papilor.",
    story: [
      "Avignonul e încă un oraș închis. Un inel aproape complet de ziduri medievale, cu turnuri și porți, înconjoară orașul vechi — peste patru kilometri de piatră ridicată în vremea papilor ca să apere bogăția dinăuntru. Puține orașe din Europa și-au păstrat zidurile atât de întregi.",
      "Construite în secolul al XIV-lea, când orașul, plin de comori, avea nevoie de protecție împotriva bandelor de mercenari, zidurile au fost restaurate în secolul al XIX-lea și dau și azi Avignonului silueta lui inconfundabilă."
    ],
    see: [
      "Poți merge de-a lungul lor, intra prin porțile vechi și ieși spre malul Ronului — Quai de la Ligne — pentru o plimbare lângă apă, cu palatul și podul în câmpul vizual.",
      "Dacă e foarte cald, scurtează partea de pe mal. Plimbarea e cea mai frumoasă spre seară, când lumina devine aurie și podul începe să se ilumineze."
    ],
    info: [
      ["Tarif", "gratuit"],
      ["Cel mai bun moment", "spre seară, pentru lumină și răcoare"]
    ]
  }
];
