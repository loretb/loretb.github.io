const docEl = document.documentElement;
const titleEl = document.querySelector("title");
const metaDescription = document.querySelector('meta[name="description"]');
const metaKeywords = document.querySelector('meta[name="keywords"]');
const ogLocale = document.querySelector('meta[property="og:locale"]');
const ogTitle = document.querySelector('meta[property="og:title"]');
const ogDescription = document.querySelector('meta[property="og:description"]');

const sprinkleRain = document.getElementById("sprinkle-rain");
const sprinkleToggle = document.getElementById("sprinkle-toggle");
const jarFill = document.getElementById("jar-fill");
const spreadRange = document.getElementById("spread-range");
const sprinkleRange = document.getElementById("sprinkle-range");
const flavorSelect = document.getElementById("flavor-select");
const butterOutput = document.getElementById("butter-output");
const sprinkleOutput = document.getElementById("sprinkle-output");
const butterLayer = document.getElementById("butter-layer");
const sprinkleLayer = document.getElementById("sprinkle-layer");
const builderResult = document.getElementById("builder-result");
const quizForm = document.getElementById("quiz-form");
const quizResult = document.getElementById("quiz-result");
const nameTabs = [...document.querySelectorAll(".name-tab")];
const namePanel = document.getElementById("name-panel");
const langButtons = [...document.querySelectorAll(".lang-button")];
const presetButtons = [...document.querySelectorAll(".preset-button")];
const translatableNodes = [...document.querySelectorAll("[data-i18n]")];

const presets = {
  balanced: { butter: 60, sprinkles: 30, flavor: "classic" },
  kid: { butter: 72, sprinkles: 48, flavor: "party" },
  pure: { butter: 48, sprinkles: 38, flavor: "classic" },
  light: { butter: 35, sprinkles: 18, flavor: "white" }
};

const flavorColors = {
  classic: ["#4b2614", "#63321b", "#8a4c24"],
  white: ["#fff1ce", "#efd7a8", "#e3bf83"],
  fruit: ["#f45d7f", "#f7b733", "#377bff", "#37a566"],
  party: ["#ffffff", "#9cbaff", "#6f8fff"]
};

const translations = {
  nl: {
    lang: "nl-BE",
    locale: "nl_BE",
    title: "Hagelslag en muizenstrontjes | Oorsprong, merken, namen en Belgische ontbijtpret",
    description:
      "Ontdek de oorsprong van hagelslag en muizenstrontjes, de bekendste merken, regionale namen, geschiedenis en Belgische ontbijttradities op één speelse, meertalige pagina.",
    keywords:
      "hagelslag, muizenstrontjes, chocoladehagelslag, oorsprong hagelslag, merken hagelslag, Venz, De Ruijter, Belgische namen hagelslag, ontbijt België",
    ogTitle: "Hagelslag en muizenstrontjes",
    ogDescription:
      "Een rijke Belgische onepager over hagelslag: oorsprong, merken, namen, geschiedenis en interactieve ontbijtpret.",
    navStory: "Verhaal",
    navBrands: "Merken",
    navNames: "Namen",
    navPlay: "Spelen",
    navFaq: "FAQ",
    heroEyebrow: "Belgische ontbijticonen, Nederlandse roots, veel te veel charme",
    heroTitle: "Hagelslag en muizenstrontjes: klein beleg, groot cultureel verhaal.",
    heroText:
      "Hagelslag is veel meer dan chocolade op brood. Het is nostalgie, ontbijtcomfort, taalgrap en culinaire identiteit in één. Op deze pagina ontdek je de oorsprong, de bekendste merken, de Vlaamse bijnaam <strong>muizenstrontjes</strong> en waarom de liefde voor deze korrels al generaties meegaat.",
    heroCtaPrimary: "Bouw je boterham",
    heroCtaSecondary: "Start strooiselmodus",
    heroCtaSecondaryStop: "Stop strooiselmodus",
    statOne: "Vaak geciteerd startpunt van hagelslag in Amsterdam",
    statTwo: "Venz maakt chocoladehagelslag groot",
    statThree: "Nederlands eerst, daarna Engels en Frans",
    jarLabel: "HAGELSLAGMETER",
    jarLow: "Braaf",
    jarHigh: "Overdreven",
    noteTitle: "Wist je dit?",
    noteText: "De naam <em>hagelslag</em> verwijst naar een hagelbui: precies het effect van korrels die over een boterham regenen.",
    seoEyebrow: "SEO-intro",
    seoTitle: "Wat is hagelslag precies?",
    seoTextOne:
      "Hagelslag is een populaire Nederlandse en Belgische broodtopping van zoete korrels, meestal chocolade, die vooral op beboterde boterhammen of beschuit gegeten wordt. In Vlaanderen hoor je ook vaak <strong>muizenstrontjes</strong>, een bijnaam die tegelijk grof en vertederend is.",
    seoTextTwo:
      "Deze onepager bundelt de geschiedenis van hagelslag, de rol van merken zoals Venz en De Ruijter, de verschillende productnamen zoals <em>chocoladehagelslag</em>, <em>vruchtenhagel</em> en <em>vlokken</em>, en de Belgische context waarin muizenstrontjes een begrip werd.",
    highlightEyebrow: "Waarom dit onderwerp blijft scoren",
    highlightOne: "Sterke zoekwoorden rond oorsprong, merken, varianten en benamingen",
    highlightTwo: "Culturele relevantie in België en Nederland",
    highlightThree: "Combinatie van geschiedenis, nostalgie en ontbijtbeleving",
    highlightFour: "Meertalige inhoud voor breder bereik",
    storyEyebrow: "Oorsprong en geschiedenis",
    storyTitle: "Van anijskorrel tot chocolade-icoon.",
    storyIntro:
      "De bekendste oorsprongsverhalen situeren hagelslag in Amsterdam rond <strong>1919</strong>, waar B.E. Dieperink van VENCO kleine anijskorrels zou hebben ontwikkeld tijdens een hagelbui. Chocoladehagelslag kwam later en werd het product dat vandaag het meest herkenbaar is.",
    timeOneTitle: "Eerste hagelslag",
    timeOneText: "Vroege hagelslag was eerder anijsachtig dan chocoladeachtig. Dat maakt de chocoladeversie historisch gezien een tweede hoofdstuk.",
    timeTwoTitle: "Meer smaken",
    timeTwoText: "De Ruijter bouwde verder op fruit- en anijsvarianten. Daardoor ontstonden productnamen zoals vruchtenhagel naast het algemene hagelslagverhaal.",
    timeThreeTitle: "Chocolade wint",
    timeThreeText: "Venz wordt breed genoemd als merk dat chocoladehagelslag commercieel groot maakte en op de ontbijttafel verankerde.",
    timeFourYear: "Vandaag",
    timeFourTitle: "Cultureel erfgoed",
    timeFourText: "Vandaag leeft hagelslag voort als comfortfood, jeugdherinnering, exportproduct en bron van eindeloze discussies over hoeveel te veel is.",
    captionOne: "Klassieke close-up van hagelslag. Beeld via Wikimedia Commons.",
    captionTwo: "Open boterhammen met hagelslag. Beeld via Wikimedia Commons.",
    captionThree: "Meer bewijs dat boter plus hagelslag bijna altijd werkt. Beeld via Wikimedia Commons.",
    brandsEyebrow: "Merken en markt",
    brandsTitle: "De merken die hagelslag groot maakten.",
    brandsIntro: "Hagelslag is een categorie met veel spelers, maar een paar namen blijven telkens terugkomen in de geschiedenis en in het collectieve geheugen.",
    brandVenz: "Venz is hét merk dat het sterkst met chocoladehagelslag geassocieerd wordt. Het merk gaf de categorie schaal, zichtbaarheid en dagelijks ritueel.",
    brandRuijter: "De Ruijter is cruciaal voor variatie: muisjes, vruchtenhagel en andere strooiproducten die mee het taalgebruik en de traditie vormden.",
    brandStoreTitle: "Huismerken",
    brandStoreText: "Supermarkten maakten hagelslag nog alledaagser met budgetvriendelijke, pure en extra-grote varianten voor elk type ontbijteter.",
    namesEyebrow: "Benamingen en varianten",
    namesTitle: "Eén product, veel woorden, nog meer meningen.",
    tabNetherlands: "Nederland",
    tabBelgium: "België",
    tabFlavors: "Smaken",
    glossaryHagelslag: "De algemene Nederlandse term voor zoete strooikorrels op brood.",
    glossaryChocolate: "De bekendste variant, meestal bedoeld wanneer mensen gewoon “hagelslag” zeggen.",
    glossaryMouse: "Een volkse Vlaamse bijnaam voor chocoladehagelslag. Onsmakelijk letterlijk, onweerstaanbaar in toon.",
    glossaryMuisjes: "Meestal anijszaadjes met suikerlaagje, vaak bij geboortes, maar in de volksmond soms door elkaar gebruikt.",
    glossaryFruit: "Fruitige korrels die de kleurrijke kant van de categorie tonen.",
    glossaryFlakes: "Geen korrels maar chocoladevlokken, wel familie van hetzelfde ontbijtritueel.",
    playEyebrow: "Interactieve speeltuin",
    playTitle: "Maak, test en verdedig je ideale hagelslagontbijt.",
    builderTitle: "Bouw je boterham",
    builderIntro: "Kies je boterlaag, strooidichtheid en smaak. De preview reageert live en blijft stabiel in plaats van willekeurig heen en weer te springen.",
    presetBalanced: "Gebalanceerd",
    presetKid: "Kinderfeest",
    presetPure: "Extra puur",
    presetLight: "Voorzichtig",
    butterLabel: "Hoeveel boter?",
    densityLabel: "Hoeveel hagelslag?",
    flavorLabel: "Welke stijl?",
    optionClassic: "Klassieke chocolade",
    optionWhite: "Witte chocolade",
    optionFruit: "Vruchtenhagel",
    optionParty: "Blauw-wit feest",
    quizTitle: "Welk type hagelslag ben jij?",
    quizIntro: "Geen losse grap meer: dit is nu een echte mini-quiz met scorelogica, meerdere uitkomsten en direct vertaald resultaat.",
    quizQ1: "Hoe ziet jouw ideale ontbijt eruit?",
    quizQ1A: "Rustig en klassiek",
    quizQ1B: "Luid en vrolijk",
    quizQ1C: "Kort maar intens",
    quizQ2: "Welke smaakbaan neem je?",
    quizQ2A: "Pure chocolade-zekerheid",
    quizQ2B: "Fruit en kleur",
    quizQ2C: "Historische anijsenergie",
    quizQ3: "Welke naam wint voor jou?",
    quizButton: "Toon mijn resultaat",
    faqTitle: "Veelgestelde vragen over hagelslag en muizenstrontjes.",
    faqOneQ: "Wat is hagelslag?",
    faqOneA: "Hagelslag is zoet broodbeleg in korrelvorm, meestal van chocolade, dat vooral op beboterde boterhammen of beschuit wordt gegeten.",
    faqTwoQ: "Waarom zeggen Vlamingen muizenstrontjes?",
    faqTwoA: "Muizenstrontjes is een speelse bijnaam in Vlaanderen voor chocoladehagelslag, gebaseerd op de vorm en grootte van de korrels.",
    faqThreeQ: "Wie vond hagelslag uit?",
    faqThreeA: "De meest geciteerde oorsprong verwijst naar B.E. Dieperink van VENCO in Amsterdam rond 1919, terwijl chocoladehagelslag later door merken als Venz groot werd gemaakt.",
    faqFourQ: "Wat zijn de bekendste merken?",
    faqFourA: "Venz en De Ruijter zijn de twee namen die historisch het vaakst met hagelslag worden verbonden, naast vele huismerken.",
    footerTitle: "Kleine korrels, groot ontbijtverhaal.",
    footerText: "Deze pagina combineert historische samenvattingen over hagelslag, merkgeschiedenis van Venz en De Ruijter, gangbare Belgische en Nederlandse benamingen en vrij beschikbare beelden uit Wikimedia Commons.",
    builderButterOutput: (value) => `Boterdekking: ${value}%`,
    builderSprinkleOutput: (value) => `Strooidichtheid: ${value} korrels`,
    builderResult: {
      classic: (tone) => `Resultaat: een ${tone} klassieke chocoladeboterham met overtuiging.`,
      white: (tone) => `Resultaat: een ${tone} witte-chocoladeversie voor wie zachter wil starten.`,
      fruit: (tone) => `Resultaat: een ${tone} vruchtenhagelcombinatie met opvallend veel vrolijkheid.`,
      party: (tone) => `Resultaat: een ${tone} blauw-wit feeststuk dat niemand subtiel kan noemen.`
    },
    builderTones: {
      light: "lichte",
      balanced: "gebalanceerde",
      rich: "rijke",
      extreme: "volledig ontspoorde"
    },
    namePanels: {
      netherlands: {
        title: "Hagelslag",
        text: "In Nederland is hagelslag de standaardterm voor strooibroodbeleg, zeker voor de chocoladevariant. De naam roept het beeld op van hagel die op brood neerkomt."
      },
      belgium: {
        title: "Muizenstrontjes",
        text: "In Vlaanderen hoor je vaak muizenstrontjes. Letterlijk is het geen sterke marketing, maar cultureel werkt het perfect: speels, volks en meteen herkenbaar."
      },
      flavors: {
        title: "Chocoladehagelslag, vruchtenhagel en vlokken",
        text: "Naast de algemene naam bestaan er smaak- en vormwoorden. Chocoladehagelslag is de bekendste, vruchtenhagel is fruitig en vlokken mikken op een andere textuur."
      }
    },
    quizResults: {
      classic: "Jij bent klassieke chocoladehagelslag: betrouwbaar, iconisch en perfect in staat om een gewone ochtend beter te maken.",
      fruit: "Jij bent vruchtenhagel: kleurrijk, speels en licht chaotisch, maar altijd goed voor sfeer aan tafel.",
      anise: "Jij bent oude-school anijshagel: historisch, eigenzinnig en verrassend trots op je niche-status.",
      mouse: "Jij bent muizenstrontjes: grappig, memorabel en veel sympathieker dan je naam ooit doet vermoeden."
    }
  },
  en: {
    lang: "en",
    locale: "en_US",
    title: "Hagelslag and muizenstrontjes | Origin, brands, names and Belgian breakfast culture",
    description:
      "Explore the origin of hagelslag and muizenstrontjes, major brands, regional names, history and Belgian breakfast traditions on one playful multilingual page.",
    keywords:
      "hagelslag, muizenstrontjes, chocolate sprinkles, origin of hagelslag, hagelslag brands, Venz, De Ruijter, Belgian breakfast culture",
    ogTitle: "Hagelslag and muizenstrontjes",
    ogDescription:
      "A Belgian-first one-pager about hagelslag: origin, brands, names, history and interactive breakfast fun.",
    navStory: "Story",
    navBrands: "Brands",
    navNames: "Names",
    navPlay: "Play",
    navFaq: "FAQ",
    heroEyebrow: "Belgian breakfast icon, Dutch roots, too much charm",
    heroTitle: "Hagelslag and muizenstrontjes: tiny topping, big cultural story.",
    heroText:
      "Hagelslag is much more than chocolate on bread. It is nostalgia, breakfast comfort, language humor and food identity at once. This page covers the origin, the best-known brands, the Flemish nickname <strong>muizenstrontjes</strong> and why these little sprinkles still matter.",
    heroCtaPrimary: "Build your sandwich",
    heroCtaSecondary: "Start sprinkle mode",
    heroCtaSecondaryStop: "Stop sprinkle mode",
    statOne: "Widely cited Amsterdam starting point for hagelslag",
    statTwo: "Venz turned chocolate hagelslag into a staple",
    statThree: "Dutch first, then English and French",
    jarLabel: "SPRINKLE METER",
    jarLow: "Tame",
    jarHigh: "Excessive",
    noteTitle: "Did you know?",
    noteText: "The word <em>hagelslag</em> refers to a burst of hail, which matches the visual effect of sprinkles raining onto bread.",
    seoEyebrow: "SEO intro",
    seoTitle: "What exactly is hagelslag?",
    seoTextOne:
      "Hagelslag is a popular Dutch and Belgian bread topping made of sweet granules, usually chocolate, most often eaten on buttered bread or crisp rusks. In Flanders, many people also say <strong>muizenstrontjes</strong>, a nickname that is both ridiculous and affectionate.",
    seoTextTwo:
      "This one-pager brings together the history of hagelslag, the role of brands such as Venz and De Ruijter, product terms like <em>chocoladehagelslag</em>, <em>vruchtenhagel</em> and <em>vlokken</em>, and the Belgian context in which muizenstrontjes became a familiar word.",
    highlightEyebrow: "Why this topic keeps ranking",
    highlightOne: "Strong search terms around origin, brands, variants and names",
    highlightTwo: "High cultural relevance in Belgium and the Netherlands",
    highlightThree: "A blend of history, nostalgia and breakfast ritual",
    highlightFour: "Multilingual content for broader reach",
    storyEyebrow: "Origin and history",
    storyTitle: "From anise granule to chocolate icon.",
    storyIntro:
      "The best-known origin stories place hagelslag in Amsterdam around <strong>1919</strong>, where B.E. Dieperink of VENCO is said to have created small anise-based pieces during a hailstorm. Chocolate hagelslag came later and became the most recognizable form.",
    timeOneTitle: "First hagelslag",
    timeOneText: "Early hagelslag was more anise than chocolate. That makes the chocolate version the second major chapter in the story.",
    timeTwoTitle: "More flavors",
    timeTwoText: "De Ruijter expanded the category with fruit and anise varieties, which helped create product terms such as vruchtenhagel.",
    timeThreeTitle: "Chocolate wins",
    timeThreeText: "Venz is widely credited as the brand that helped chocolate hagelslag become commercially dominant and culturally fixed at breakfast.",
    timeFourYear: "Today",
    timeFourTitle: "Cultural comfort food",
    timeFourText: "Today hagelslag lives on as comfort food, childhood memory, export curiosity and a source of endless debate about quantity.",
    captionOne: "Classic hagelslag close-up. Image via Wikimedia Commons.",
    captionTwo: "Open-faced hagelslag sandwiches. Image via Wikimedia Commons.",
    captionThree: "More proof that butter plus sprinkles almost always works. Image via Wikimedia Commons.",
    brandsEyebrow: "Brands and market",
    brandsTitle: "The brands that made hagelslag famous.",
    brandsIntro: "Many companies sell hagelslag, but a few names keep returning in both history and collective memory.",
    brandVenz: "Venz is the brand most strongly tied to chocolate hagelslag. It gave the category scale, visibility and daily ritual.",
    brandRuijter: "De Ruijter matters for variety: muisjes, fruit sprinkles and other products that shaped language and tradition around the category.",
    brandStoreTitle: "Store brands",
    brandStoreText: "Supermarkets made hagelslag even more everyday with affordable, dark and extra-large versions for every breakfast personality.",
    namesEyebrow: "Names and variants",
    namesTitle: "One product, many words, even more opinions.",
    tabNetherlands: "Netherlands",
    tabBelgium: "Belgium",
    tabFlavors: "Flavors",
    glossaryHagelslag: "The general Dutch term for sweet sprinkle toppings on bread.",
    glossaryChocolate: "The best-known version, usually what people mean when they simply say hagelslag.",
    glossaryMouse: "A colloquial Flemish nickname for chocolate hagelslag. Literally unpleasant, culturally excellent.",
    glossaryMuisjes: "Usually sugared anise seeds, often linked to births, but sometimes mixed into casual speech about sprinkles.",
    glossaryFruit: "Fruit-flavored granules that show the colorful side of the category.",
    glossaryFlakes: "Not granules but chocolate flakes, still part of the same breakfast family.",
    playEyebrow: "Interactive playground",
    playTitle: "Build, test and defend your ideal hagelslag breakfast.",
    builderTitle: "Build your sandwich",
    builderIntro: "Choose butter level, sprinkle density and flavor. The preview now reacts live and stays stable instead of jumping around randomly.",
    presetBalanced: "Balanced",
    presetKid: "Party kid",
    presetPure: "Extra dark",
    presetLight: "Careful",
    butterLabel: "How much butter?",
    densityLabel: "How much hagelslag?",
    flavorLabel: "Which style?",
    optionClassic: "Classic chocolate",
    optionWhite: "White chocolate",
    optionFruit: "Fruit sprinkles",
    optionParty: "Blue-white party",
    quizTitle: "Which hagelslag are you?",
    quizIntro: "No more throwaway joke: this is now a real mini-quiz with score logic, several outcomes and translated results.",
    quizQ1: "What does your ideal breakfast feel like?",
    quizQ1A: "Calm and classic",
    quizQ1B: "Loud and joyful",
    quizQ1C: "Short but intense",
    quizQ2: "Which flavor lane do you choose?",
    quizQ2A: "Chocolate certainty",
    quizQ2B: "Fruit and color",
    quizQ2C: "Historic anise energy",
    quizQ3: "Which name wins for you?",
    quizButton: "Show my result",
    faqTitle: "Frequently asked questions about hagelslag and muizenstrontjes.",
    faqOneQ: "What is hagelslag?",
    faqOneA: "Hagelslag is a sweet bread topping in granule form, usually chocolate, most often eaten on buttered bread or rusks.",
    faqTwoQ: "Why do Flemish people say muizenstrontjes?",
    faqTwoA: "Muizenstrontjes is a playful Flemish nickname for chocolate hagelslag, based on the size and shape of the pieces.",
    faqThreeQ: "Who invented hagelslag?",
    faqThreeA: "The most cited origin points to B.E. Dieperink of VENCO in Amsterdam around 1919, while chocolate hagelslag later became prominent through brands such as Venz.",
    faqFourQ: "Which brands are most famous?",
    faqFourA: "Venz and De Ruijter are the two names most often connected to hagelslag historically, alongside many store brands.",
    footerTitle: "Small sprinkles, big breakfast story.",
    footerText: "This page combines historical summaries about hagelslag, brand history for Venz and De Ruijter, common Belgian and Dutch naming patterns and freely available images from Wikimedia Commons.",
    builderButterOutput: (value) => `Butter coverage: ${value}%`,
    builderSprinkleOutput: (value) => `Sprinkle density: ${value} pieces`,
    builderResult: {
      classic: (tone) => `Result: a ${tone} classic chocolate sandwich with confidence.`,
      white: (tone) => `Result: a ${tone} white-chocolate version for a softer start.`,
      fruit: (tone) => `Result: a ${tone} fruit-sprinkle combination with obvious cheerful energy.`,
      party: (tone) => `Result: a ${tone} blue-and-white showpiece that nobody could call subtle.`
    },
    builderTones: {
      light: "light",
      balanced: "balanced",
      rich: "rich",
      extreme: "completely unhinged"
    },
    namePanels: {
      netherlands: {
        title: "Hagelslag",
        text: "In the Netherlands, hagelslag is the standard word for sweet sprinkle toppings, especially the chocolate version. The name evokes hail falling across bread."
      },
      belgium: {
        title: "Muizenstrontjes",
        text: "In Flanders, many people say muizenstrontjes. Literally it is terrible branding, culturally it is perfect: playful, familiar and instantly memorable."
      },
      flavors: {
        title: "Chocoladehagelslag, vruchtenhagel and vlokken",
        text: "Alongside the general term, there are flavor and format words. Chocoladehagelslag is the main one, vruchtenhagel is fruit-based and vlokken target a different texture."
      }
    },
    quizResults: {
      classic: "You are classic chocolate hagelslag: reliable, iconic and fully capable of improving an ordinary morning.",
      fruit: "You are vruchtenhagel: colorful, playful and slightly chaotic, but always good for the mood at the table.",
      anise: "You are old-school anise hagel: historic, opinionated and surprisingly proud of your niche status.",
      mouse: "You are muizenstrontjes: funny, memorable and much more charming than your literal name suggests."
    }
  },
  fr: {
    lang: "fr-BE",
    locale: "fr_BE",
    title: "Hagelslag et muizenstrontjes | Origine, marques, noms et culture du petit-déjeuner belge",
    description:
      "Découvrez l’origine du hagelslag et des muizenstrontjes, les marques majeures, les noms régionaux, l’histoire et les traditions belges du petit-déjeuner sur une page ludique et multilingue.",
    keywords:
      "hagelslag, muizenstrontjes, vermicelles au chocolat, origine hagelslag, marques hagelslag, Venz, De Ruijter, petit-déjeuner belge",
    ogTitle: "Hagelslag et muizenstrontjes",
    ogDescription:
      "Une page belge consacrée au hagelslag : origine, marques, noms, histoire et interactions amusantes.",
    navStory: "Histoire",
    navBrands: "Marques",
    navNames: "Noms",
    navPlay: "Jouer",
    navFaq: "FAQ",
    heroEyebrow: "Icône du petit-déjeuner belge, racines néerlandaises, beaucoup trop de charme",
    heroTitle: "Hagelslag et muizenstrontjes : une toute petite garniture, une très grande histoire.",
    heroText:
      "Le hagelslag, ce n’est pas seulement du chocolat sur du pain. C’est de la nostalgie, du confort matinal, de l’humour linguistique et de l’identité culinaire. Cette page présente l’origine, les marques les plus connues, le surnom flamand <strong>muizenstrontjes</strong> et la raison de sa popularité durable.",
    heroCtaPrimary: "Construire mon tartine",
    heroCtaSecondary: "Lancer le mode pluie",
    heroCtaSecondaryStop: "Arrêter le mode pluie",
    statOne: "Point de départ souvent cité à Amsterdam",
    statTwo: "Venz a popularisé le chocolat hagelslag",
    statThree: "Néerlandais d’abord, puis anglais et français",
    jarLabel: "NIVEAU DE VERMICELLES",
    jarLow: "Sage",
    jarHigh: "Excessif",
    noteTitle: "Le saviez-vous ?",
    noteText: "Le mot <em>hagelslag</em> évoque une averse de grêle, exactement comme les grains qui tombent sur une tartine beurrée.",
    seoEyebrow: "Introduction SEO",
    seoTitle: "Qu’est-ce que le hagelslag ?",
    seoTextOne:
      "Le hagelslag est une garniture sucrée très populaire aux Pays-Bas et en Belgique, composée de petits grains, généralement au chocolat, mangés sur du pain beurré ou du biscuit rusk. En Flandre, on entend aussi souvent <strong>muizenstrontjes</strong>, un surnom à la fois absurde et affectueux.",
    seoTextTwo:
      "Cette page rassemble l’histoire du hagelslag, le rôle de marques comme Venz et De Ruijter, des termes comme <em>chocoladehagelslag</em>, <em>vruchtenhagel</em> et <em>vlokken</em>, ainsi que le contexte belge dans lequel le mot muizenstrontjes s’est imposé.",
    highlightEyebrow: "Pourquoi ce sujet performe",
    highlightOne: "Mots-clés forts autour de l’origine, des marques, des variantes et des noms",
    highlightTwo: "Forte pertinence culturelle en Belgique et aux Pays-Bas",
    highlightThree: "Mélange d’histoire, de nostalgie et de rituel du petit-déjeuner",
    highlightFour: "Contenu multilingue pour une audience plus large",
    storyEyebrow: "Origine et histoire",
    storyTitle: "Du grain d’anis à l’icône chocolatée.",
    storyIntro:
      "Les récits les plus connus situent l’origine du hagelslag à Amsterdam vers <strong>1919</strong>, où B.E. Dieperink de VENCO aurait créé de petits grains à l’anis pendant une averse de grêle. La version au chocolat est arrivée plus tard et est devenue la plus célèbre.",
    timeOneTitle: "Premier hagelslag",
    timeOneText: "Le hagelslag d’origine était plus proche de l’anis que du chocolat. La version chocolatée représente donc un deuxième grand chapitre.",
    timeTwoTitle: "Plus de saveurs",
    timeTwoText: "De Ruijter a élargi la catégorie avec des variantes fruitées et anisées, ce qui a aidé à diffuser des noms comme vruchtenhagel.",
    timeThreeTitle: "Le chocolat gagne",
    timeThreeText: "Venz est largement cité comme la marque qui a rendu le chocolat hagelslag dominant dans le commerce et dans le rituel du petit-déjeuner.",
    timeFourYear: "Aujourd’hui",
    timeFourTitle: "Confort culturel",
    timeFourText: "Aujourd’hui, le hagelslag reste un aliment réconfortant, un souvenir d’enfance, une curiosité exportée et un sujet de débat sans fin sur les quantités.",
    captionOne: "Gros plan classique sur le hagelslag. Image via Wikimedia Commons.",
    captionTwo: "Tartines ouvertes avec hagelslag. Image via Wikimedia Commons.",
    captionThree: "Encore une preuve que beurre plus vermicelles fonctionne presque toujours. Image via Wikimedia Commons.",
    brandsEyebrow: "Marques et marché",
    brandsTitle: "Les marques qui ont rendu le hagelslag célèbre.",
    brandsIntro: "Beaucoup d’entreprises vendent du hagelslag, mais quelques noms reviennent sans cesse dans l’histoire et la mémoire collective.",
    brandVenz: "Venz est la marque la plus fortement liée au chocolat hagelslag. Elle a donné à la catégorie ampleur, visibilité et présence quotidienne.",
    brandRuijter: "De Ruijter compte pour la variété : muisjes, produits fruités et autres références qui ont façonné le vocabulaire et la tradition.",
    brandStoreTitle: "Marques de magasin",
    brandStoreText: "Les supermarchés ont rendu le hagelslag encore plus quotidien grâce à des versions accessibles, plus noires ou plus généreuses.",
    namesEyebrow: "Noms et variantes",
    namesTitle: "Un produit, beaucoup de mots, encore plus d’avis.",
    tabNetherlands: "Pays-Bas",
    tabBelgium: "Belgique",
    tabFlavors: "Saveurs",
    glossaryHagelslag: "Le terme néerlandais général pour les garnitures sucrées à saupoudrer sur le pain.",
    glossaryChocolate: "La version la plus connue, souvent celle que l’on entend simplement par hagelslag.",
    glossaryMouse: "Un surnom familier flamand pour le hagelslag au chocolat. Littéralement douteux, culturellement excellent.",
    glossaryMuisjes: "Généralement des graines d’anis sucrées, souvent liées aux naissances, mais parfois mêlées au vocabulaire des vermicelles.",
    glossaryFruit: "Des grains fruités qui montrent la facette colorée de la catégorie.",
    glossaryFlakes: "Pas des grains mais des copeaux de chocolat, toujours dans la même famille du petit-déjeuner.",
    playEyebrow: "Zone interactive",
    playTitle: "Créez, testez et défendez votre petit-déjeuner hagelslag idéal.",
    builderTitle: "Construisez votre tartine",
    builderIntro: "Choisissez le niveau de beurre, la densité de grains et le style. L’aperçu réagit en direct et reste stable au lieu de bouger au hasard.",
    presetBalanced: "Équilibré",
    presetKid: "Fête d’enfant",
    presetPure: "Très noir",
    presetLight: "Léger",
    butterLabel: "Quelle quantité de beurre ?",
    densityLabel: "Quelle quantité de hagelslag ?",
    flavorLabel: "Quel style ?",
    optionClassic: "Chocolat classique",
    optionWhite: "Chocolat blanc",
    optionFruit: "Version fruitée",
    optionParty: "Fête bleu-blanc",
    quizTitle: "Quel hagelslag êtes-vous ?",
    quizIntro: "Ce n’est plus une simple blague : c’est maintenant un vrai mini-quiz avec logique de score, plusieurs profils et résultat traduit.",
    quizQ1: "À quoi ressemble votre petit-déjeuner idéal ?",
    quizQ1A: "Calme et classique",
    quizQ1B: "Bruyant et joyeux",
    quizQ1C: "Court mais intense",
    quizQ2: "Quelle voie gustative choisissez-vous ?",
    quizQ2A: "La certitude du chocolat",
    quizQ2B: "Le fruit et la couleur",
    quizQ2C: "L’énergie historique de l’anis",
    quizQ3: "Quel nom gagne pour vous ?",
    quizButton: "Afficher mon résultat",
    faqTitle: "Questions fréquentes sur le hagelslag et les muizenstrontjes.",
    faqOneQ: "Qu’est-ce que le hagelslag ?",
    faqOneA: "Le hagelslag est une garniture sucrée en petits grains, généralement au chocolat, mangée surtout sur du pain beurré ou du beschuit.",
    faqTwoQ: "Pourquoi dit-on muizenstrontjes en Flandre ?",
    faqTwoA: "Muizenstrontjes est un surnom flamand amusant pour le hagelslag au chocolat, inspiré par la forme et la taille des grains.",
    faqThreeQ: "Qui a inventé le hagelslag ?",
    faqThreeA: "L’origine la plus souvent citée pointe vers B.E. Dieperink de VENCO à Amsterdam vers 1919, tandis que le hagelslag au chocolat s’est imposé plus tard avec des marques comme Venz.",
    faqFourQ: "Quelles sont les marques les plus connues ?",
    faqFourA: "Venz et De Ruijter sont les deux noms les plus souvent associés historiquement au hagelslag, aux côtés de nombreuses marques de distributeur.",
    footerTitle: "Petits grains, grande histoire du petit-déjeuner.",
    footerText: "Cette page réunit des résumés historiques sur le hagelslag, l’histoire des marques Venz et De Ruijter, les usages belges et néerlandais des noms et des images libres provenant de Wikimedia Commons.",
    builderButterOutput: (value) => `Couverture de beurre : ${value}%`,
    builderSprinkleOutput: (value) => `Densité de grains : ${value} pièces`,
    builderResult: {
      classic: (tone) => `Résultat : une tartine au chocolat classique, ${tone}, avec beaucoup d’assurance.`,
      white: (tone) => `Résultat : une version au chocolat blanc, ${tone}, pour un départ plus doux.`,
      fruit: (tone) => `Résultat : une combinaison fruitée, ${tone}, avec une énergie joyeuse très visible.`,
      party: (tone) => `Résultat : une création bleu-blanc, ${tone}, que personne ne qualifiera de discrète.`
    },
    builderTones: {
      light: "légère",
      balanced: "équilibrée",
      rich: "généreuse",
      extreme: "complètement excessive"
    },
    namePanels: {
      netherlands: {
        title: "Hagelslag",
        text: "Aux Pays-Bas, hagelslag est le terme standard pour les garnitures sucrées à saupoudrer sur le pain, surtout la version au chocolat."
      },
      belgium: {
        title: "Muizenstrontjes",
        text: "En Flandre, on entend souvent muizenstrontjes. Littéralement, ce n’est pas un nom très élégant, mais culturellement il fonctionne parfaitement."
      },
      flavors: {
        title: "Chocoladehagelslag, vruchtenhagel et vlokken",
        text: "À côté du terme général, il existe des mots selon la saveur et la forme. Chocoladehagelslag domine, vruchtenhagel est fruité et vlokken vise une autre texture."
      }
    },
    quizResults: {
      classic: "Vous êtes le hagelslag classique au chocolat : fiable, iconique et parfaitement capable d’améliorer un matin ordinaire.",
      fruit: "Vous êtes le vruchtenhagel : coloré, joueur et légèrement chaotique, mais toujours excellent pour l’ambiance.",
      anise: "Vous êtes l’anijshagel old-school : historique, affirmé et étonnamment fier de sa niche.",
      mouse: "Vous êtes les muizenstrontjes : drôle, mémorable et bien plus charmant que votre nom littéral."
    }
  }
};

let currentLang = "nl";
let currentRegion = "netherlands";
let sprinkleMode = false;
let rainTimer = null;

function seededNumber(seed) {
  return Math.abs(Math.sin(seed) * 10000) % 1;
}

function updateMeta() {
  const t = translations[currentLang];
  docEl.lang = t.lang;
  titleEl.textContent = t.title;
  metaDescription.setAttribute("content", t.description);
  metaKeywords.setAttribute("content", t.keywords);
  ogLocale.setAttribute("content", t.locale);
  ogTitle.setAttribute("content", t.ogTitle);
  ogDescription.setAttribute("content", t.ogDescription);
}

function updateStaticText() {
  const t = translations[currentLang];
  translatableNodes.forEach((node) => {
    const key = node.dataset.i18n;
    const value = t[key];
    if (typeof value !== "undefined") {
      node.innerHTML = value;
    }
  });

  [...flavorSelect.options].forEach((option) => {
    const key = option.dataset.i18n;
    if (key && t[key]) {
      option.textContent = t[key];
    }
  });
}

function renderNamePanel(region) {
  currentRegion = region;
  const panel = translations[currentLang].namePanels[region];
  nameTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.region === region);
  });
  namePanel.innerHTML = `<h3>${panel.title}</h3><p>${panel.text}</p>`;
}

function setLanguage(lang) {
  currentLang = lang;
  langButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === lang);
  });
  updateMeta();
  updateStaticText();
  renderNamePanel(currentRegion);
  updateBuilder();
  if (quizResult.dataset.filled) {
    const winner = determineQuizResult();
    quizResult.textContent = translations[currentLang].quizResults[winner];
  } else {
    updateQuizPlaceholder();
  }
  sprinkleToggle.textContent = sprinkleMode
    ? translations[currentLang].heroCtaSecondaryStop
    : translations[currentLang].heroCtaSecondary;
}

function spawnSprinkleBurst() {
  const fragment = document.createDocumentFragment();
  const palette = ["#4b2614", "#ffd86f", "#ff7d95", "#6f8fff", "#fff6de"];
  for (let i = 0; i < 8; i += 1) {
    const sprinkle = document.createElement("span");
    sprinkle.className = "sprinkle";
    sprinkle.style.left = `${5 + Math.random() * 90}%`;
    sprinkle.style.background = palette[Math.floor(Math.random() * palette.length)];
    sprinkle.style.transform = `rotate(${Math.random() * 180}deg)`;
    sprinkle.style.animationDuration = `${2.8 + Math.random() * 1.7}s`;
    sprinkle.style.opacity = `${0.6 + Math.random() * 0.35}`;
    fragment.appendChild(sprinkle);
    sprinkle.addEventListener("animationend", () => sprinkle.remove(), { once: true });
  }
  sprinkleRain.appendChild(fragment);
}

function toggleSprinkleMode() {
  sprinkleMode = !sprinkleMode;
  if (sprinkleMode) {
    sprinkleToggle.textContent = translations[currentLang].heroCtaSecondaryStop;
    spawnSprinkleBurst();
    rainTimer = window.setInterval(spawnSprinkleBurst, 650);
  } else {
    sprinkleToggle.textContent = translations[currentLang].heroCtaSecondary;
    window.clearInterval(rainTimer);
    rainTimer = null;
  }
}

function activePresetName() {
  const active = presetButtons.find((button) => button.classList.contains("active"));
  return active ? active.dataset.preset : "balanced";
}

function setPreset(presetName) {
  const preset = presets[presetName];
  spreadRange.value = preset.butter;
  sprinkleRange.value = preset.sprinkles;
  flavorSelect.value = preset.flavor;
  presetButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.preset === presetName);
  });
  updateBuilder();
}

function toneFromLevels(butter, sprinkles) {
  const combined = butter + sprinkles;
  if (combined < 60) {
    return "light";
  }
  if (combined < 95) {
    return "balanced";
  }
  if (combined < 125) {
    return "rich";
  }
  return "extreme";
}

function renderSprinkles(count, flavor) {
  const palette = flavorColors[flavor];
  const pieces = [];
  const columns = Math.max(4, Math.ceil(Math.sqrt(count * 1.15)));
  const rows = Math.max(3, Math.ceil(count / columns));
  const cellWidth = 88 / columns;
  const cellHeight = 82 / rows;

  for (let i = 0; i < count; i += 1) {
    const col = i % columns;
    const row = Math.floor(i / columns);
    const left = 6 + (col * cellWidth) + seededNumber(i + count) * Math.min(6, cellWidth * 0.55);
    const top = 7 + (row * cellHeight) + seededNumber(i * 2 + count) * Math.min(6, cellHeight * 0.55);
    const rotation = Math.round(seededNumber(i * 7 + count) * 180);
    const color = palette[Math.floor(seededNumber(i * 11 + count) * palette.length)];
    pieces.push(
      `<span class="sprinkle-piece" style="left:${Math.min(left, 92)}%;top:${Math.min(top, 88)}%;--rot:${rotation}deg;background:${color};"></span>`
    );
  }
  sprinkleLayer.innerHTML = pieces.join("");
}

function updateBuilder() {
  const t = translations[currentLang];
  const butter = Number(spreadRange.value);
  const sprinkles = Number(sprinkleRange.value);
  const flavor = flavorSelect.value;
  const toneKey = toneFromLevels(butter, sprinkles);
  const tone = t.builderTones[toneKey];

  butterLayer.style.opacity = String(Math.max(0.12, butter / 100));
  jarFill.style.height = `${Math.min(92, 24 + sprinkles)}%`;
  butterOutput.textContent = t.builderButterOutput(butter);
  sprinkleOutput.textContent = t.builderSprinkleOutput(sprinkles);
  renderSprinkles(sprinkles, flavor);
  builderResult.textContent = t.builderResult[flavor](tone);
}

function determineQuizResult() {
  const data = new FormData(quizForm);
  const pace = data.get("pace");
  const flavor = data.get("flavor");
  const name = data.get("name");

  const score = { classic: 0, fruit: 0, anise: 0, mouse: 0 };

  if (pace === "steady") {
    score.classic += 2;
    score.anise += 1;
  }
  if (pace === "loud") {
    score.fruit += 2;
    score.mouse += 2;
  }
  if (pace === "bold") {
    score.classic += 1;
    score.anise += 2;
  }

  if (flavor === "classic") {
    score.classic += 3;
  }
  if (flavor === "fruit") {
    score.fruit += 3;
  }
  if (flavor === "anise") {
    score.anise += 3;
  }

  if (name === "muizenstrontjes") {
    score.mouse += 3;
  }
  if (name === "hagelslag") {
    score.classic += 1;
  }
  if (name === "muisjes") {
    score.anise += 1;
  }

  return Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];
}

function updateQuizPlaceholder() {
  const fallback =
    currentLang === "nl"
      ? "Resultaat klaar zodra je op de knop drukt."
      : currentLang === "fr"
        ? "Le résultat apparaît dès que vous cliquez."
        : "Your result appears as soon as you click.";
  if (!quizResult.dataset.filled) {
    quizResult.textContent = fallback;
  }
}

function handleQuiz(event) {
  event.preventDefault();
  const winner = determineQuizResult();
  quizResult.textContent = translations[currentLang].quizResults[winner];
  quizResult.dataset.filled = "true";
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

nameTabs.forEach((tab) => {
  tab.addEventListener("click", () => renderNamePanel(tab.dataset.region));
});

presetButtons.forEach((button) => {
  button.addEventListener("click", () => setPreset(button.dataset.preset));
});

sprinkleToggle.addEventListener("click", toggleSprinkleMode);
spreadRange.addEventListener("input", updateBuilder);
sprinkleRange.addEventListener("input", updateBuilder);
flavorSelect.addEventListener("change", updateBuilder);
quizForm.addEventListener("submit", handleQuiz);

updateMeta();
updateStaticText();
renderNamePanel(currentRegion);
setPreset(activePresetName());
updateQuizPlaceholder();
