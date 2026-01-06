import { Deal, Category } from "@/types";

export const DEALS: Deal[] = [
  {
    id: "1",
    slug: "sony-wh-1000xm5-kopfhoerer",
    title: "Sony WH-1000XM5 Kabellose Noise Cancelling Kopfhörer",
    description: "Erlebe erstklassige Klangqualität mit den neuesten Sony Premium-Kopfhörern. Die WH-1000XM5 bieten branchenführende Geräuschunterdrückung, kristallklaren Sound und bis zu 30 Stunden Akkulaufzeit. Mit Multipoint-Verbindung kannst du nahtlos zwischen zwei Bluetooth-Geräten wechseln. Die Speak-to-Chat-Technologie pausiert automatisch die Musik, wenn du sprichst. Perfekt für den täglichen Pendelverkehr, Reisen oder konzentriertes Arbeiten im Homeoffice.",
    originalPrice: 419.99,
    salePrice: 279.99,
    discount: 33,
    imageUrl: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80",
    category: "Elektronik",
    shopName: "MediaMarkt",
    affiliateLink: "https://mediamarkt.de",
    expiryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    isFeatured: true,
    rating: 4.8,
    features: [
      "Branchenführendes Active Noise Cancelling",
      "30 Stunden Akkulaufzeit",
      "Multipoint-Verbindung",
      "Speak-to-Chat Technologie"
    ]
  },
  {
    id: "2",
    slug: "apple-watch-series-9",
    title: "Apple Watch Series 9 GPS 45mm Aluminium Sportarmband",
    description: "Die Apple Watch Series 9 bringt innovative Features auf dein Handgelenk. Mit dem neuen S9 Chip ist sie schneller und effizienter denn je. Das Always-On Retina Display ist bis zu 2x heller in der Sonne. Tracke deine Gesundheitsdaten mit fortschrittlichen Sensoren für EKG, Blutsauerstoff und Schlafüberwachung. Mit watchOS 10 erhältst du verbesserte Widgets und noch mehr Möglichkeiten zur Personalisierung. Wasserdicht bis 50 Meter, perfekt für Schwimmen und Wassersport.",
    originalPrice: 449.00,
    salePrice: 389.00,
    discount: 13,
    imageUrl: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80",
    category: "Elektronik",
    shopName: "Amazon",
    affiliateLink: "https://amazon.de",
    expiryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    isFeatured: true,
    rating: 4.9,
    features: [
      "S9 Chip - schnellster Apple Watch Chip",
      "Always-On Retina Display",
      "Fortschrittliche Gesundheitssensoren",
      "Wasserdicht bis 50m"
    ]
  },
  {
    id: "3",
    slug: "lenovo-ideapad-gaming-laptop",
    title: "Lenovo IdeaPad Gaming 3 Laptop - RTX 4050, Ryzen 7",
    description: "Power für Gaming und Content Creation: Der Lenovo IdeaPad Gaming 3 kombiniert AMD Ryzen 7 7735HS Prozessor mit NVIDIA GeForce RTX 4050 Grafik. Das 15,6 Zoll Full HD Display mit 120Hz sorgt für flüssiges Gaming. 16GB DDR5 RAM und 512GB SSD bieten genug Leistung und Speicher für moderne Games. Das Kühlsystem mit dual-Lüftern hält die Temperaturen auch bei intensiven Sessions niedrig. Mit Dolby Audio genießt du immersiven Sound. Perfekt für Gamer und kreative Profis.",
    originalPrice: 1099.00,
    salePrice: 799.00,
    discount: 27,
    imageUrl: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=80",
    category: "Elektronik",
    shopName: "Otto",
    affiliateLink: "https://otto.de",
    expiryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    isFeatured: true,
    rating: 4.6,
    features: [
      "AMD Ryzen 7 7735HS Prozessor",
      "NVIDIA GeForce RTX 4050",
      "15,6\" Full HD 120Hz Display",
      "16GB DDR5 RAM, 512GB SSD"
    ]
  },
  {
    id: "4",
    slug: "adidas-ultraboost-light-laufschuhe",
    title: "Adidas Ultraboost Light Laufschuhe - Leichteste Ultraboost Ever",
    description: "Der leichteste Ultraboost aller Zeiten revolutioniert dein Lauferlebnis. Mit nur 340 Gramm bietet der Ultraboost Light maximale Energierückgabe bei minimalem Gewicht. Die Light BOOST Mittelsohle kombiniert Dämpfung mit Reaktionsfähigkeit. Das Primeknit+ Obermaterial passt sich perfekt an deinen Fuß an und bietet atmungsaktiven Komfort. Die Continental Gummisohle garantiert erstklassigen Grip bei allen Wetterbedingungen. Ideal für Langstreckenläufe, Marathontraining und tägliche Jogging-Sessions.",
    originalPrice: 189.95,
    salePrice: 129.95,
    discount: 32,
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    category: "Mode",
    shopName: "Zalando",
    affiliateLink: "https://zalando.de",
    expiryDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    isFeatured: false,
    rating: 4.7,
    features: [
      "Nur 340g - leichtester Ultraboost",
      "Light BOOST Mittelsohle",
      "Primeknit+ Obermaterial",
      "Continental Gummisohle"
    ]
  },
  {
    id: "5",
    slug: "north-face-thermoball-winterjacke",
    title: "The North Face ThermoBall Eco Winterjacke 2.0",
    description: "Bleib warm und nachhaltig durch den Winter mit der ThermoBall Eco Jacket. Die innovative ThermoBall Eco Isolierung besteht aus 100% recyceltem Material und bietet Wärme auch bei Nässe. Das wasserabweisende DWR-Finish schützt vor leichtem Regen und Schnee. Packbar in der eigenen Tasche, ideal für Reisen. Elastische Bündchen und verstellbarer Saum sorgen für perfekte Passform. Zwei Reißverschluss-Taschen bieten sicheren Stauraum. Zeitloses Design trifft auf modernste Outdoor-Technologie für Stadt und Natur.",
    originalPrice: 249.95,
    salePrice: 149.95,
    discount: 40,
    imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
    category: "Mode",
    shopName: "About You",
    affiliateLink: "https://aboutyou.de",
    expiryDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
    isFeatured: true,
    rating: 4.8,
    features: [
      "100% recycelte ThermoBall Isolierung",
      "Wasserabweisendes DWR-Finish",
      "Packbar in eigener Tasche",
      "Elastische Bündchen"
    ]
  },
  {
    id: "6",
    slug: "fjallraven-kanken-rucksack",
    title: "Fjällräven Kånken Classic Rucksack - Ikonisches Design",
    description: "Der zeitlose Kånken Rucksack ist ein schwedisches Design-Icon seit 1978. Hergestellt aus strapazierfähigem Vinylon F-Material, das wind- und wasserabweisend ist. Mit 16 Litern Fassungsvermögen bietet er Platz für Laptop, Bücher und Alltagsgegenstände. Die ergonomischen Schultergurte lassen sich auf die perfekte Länge einstellen. Das rechteckige Design maximiert den Innenraum. Zwei Seitentaschen für Trinkflaschen. In über 20 Farben erhältlich. Perfekt für Schule, Uni, Arbeit und Outdoor-Abenteuer.",
    originalPrice: 119.95,
    salePrice: 89.95,
    discount: 25,
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    category: "Mode",
    shopName: "Zalando",
    affiliateLink: "https://zalando.de",
    expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    isFeatured: false,
    rating: 4.9,
    features: [
      "Vinylon F - wind- und wasserabweisend",
      "16 Liter Fassungsvermögen",
      "Ergonomische Schultergurte",
      "Design-Icon seit 1978"
    ]
  },
  {
    id: "7",
    slug: "playstation-5-slim-digital",
    title: "PlayStation 5 Slim Digital Edition + 2 DualSense Controller",
    description: "Die neue PlayStation 5 Slim ist 30% kleiner und 18% leichter als das Originalmodell, bietet aber die gleiche Power. Erlebe atemberaubende Grafik in 8K-Auflösung und ultra-schnelle Ladezeiten dank der speziell entwickelten SSD. Mit 1TB Speicherplatz hast du Platz für deine Lieblingsspiele. Ray-Tracing sorgt für realistische Beleuchtung und Reflexionen. Im Bundle mit zwei DualSense Controllern mit haptischem Feedback und adaptiven Triggern. Genieße 3D-Audio für immersives Gaming. Die Zukunft des Gamings in kompaktem Format.",
    originalPrice: 549.99,
    salePrice: 449.99,
    discount: 18,
    imageUrl: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&q=80",
    category: "Gaming",
    shopName: "MediaMarkt",
    affiliateLink: "https://mediamarkt.de",
    expiryDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    isFeatured: true,
    rating: 4.9,
    features: [
      "30% kleiner als Original PS5",
      "1TB SSD Speicher",
      "8K Gaming & Ray-Tracing",
      "2x DualSense Controller inklusive"
    ]
  },
  {
    id: "8",
    slug: "zelda-tears-of-the-kingdom",
    title: "The Legend of Zelda: Tears of the Kingdom - Nintendo Switch",
    description: "Erkunde die Weiten von Hyrule und die Himmel darüber in diesem epischen Abenteuer. Tears of the Kingdom erweitert die Welt von Breath of the Wild mit neuen Fähigkeiten, Rätseln und Dungeons. Nutze Links neue Ultrahand-Fähigkeit, um Objekte zu kombinieren und kreative Lösungen zu finden. Reise durch Zeit und Raum, entdecke schwimmende Inseln und dunkle Höhlen. Mit über 100 Stunden Spielzeit, atemberaubender Open-World und emotionaler Story das Must-Have für jeden Nintendo Switch Besitzer.",
    originalPrice: 69.99,
    salePrice: 54.99,
    discount: 21,
    imageUrl: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=800&q=80",
    category: "Gaming",
    shopName: "Amazon",
    affiliateLink: "https://amazon.de",
    expiryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    isFeatured: false,
    rating: 5.0,
    features: [
      "Über 100 Stunden Spielzeit",
      "Neue Ultrahand-Fähigkeit",
      "Riesige Open-World",
      "Exklusiv für Nintendo Switch"
    ]
  },
  {
    id: "9",
    slug: "delonghi-magnifica-kaffeevollautomat",
    title: "DeLonghi Magnifica S ECAM 22.110.B Kaffeevollautomat",
    description: "Genieße Barista-Qualität zuhause mit dem DeLonghi Magnifica S. Das kompakte Edelstahlmahlwerk mit 13 Mahlgraden ermöglicht die perfekte Einstellung für deinen Geschmack. One-Touch Cappuccino System für cremigen Milchschaum auf Knopfdruck. Der 1,8 Liter Wassertank und 250g Bohnenbehälter sorgen für lange Kaffeefreude ohne Nachfüllen. Energiesparend durch Auto-Off-Funktion. Einfache Reinigung dank herausnehmbarer Brühgruppe. Individuelle Einstellungen für Kaffeestärke, Temperatur und Wasserhärte für perfekten Kaffeegenuss jeden Morgen.",
    originalPrice: 449.00,
    salePrice: 299.00,
    discount: 33,
    imageUrl: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800&q=80",
    category: "Haushalt",
    shopName: "Otto",
    affiliateLink: "https://otto.de",
    expiryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    isFeatured: false,
    rating: 4.7,
    features: [
      "13 Mahlgrad-Einstellungen",
      "One-Touch Cappuccino System",
      "Herausnehmbare Brühgruppe",
      "1,8L Wassertank"
    ]
  },
  {
    id: "10",
    slug: "dyson-v15-detect-staubsauger",
    title: "Dyson V15 Detect Absolute Kabelloser Staubsauger",
    description: "Wissenschaftlich bewiesen starke Reinigungsleistung mit Laser-Stauberkennung. Der V15 Detect nutzt einen grünen Laser, der mikroskopisch kleine Staubpartikel sichtbar macht, die du sonst übersehen würdest. Der LCD-Bildschirm zeigt in Echtzeit, welche und wie viele Partikel aufgesaugt werden. Bis zu 60 Minuten Laufzeit im Eco-Modus. Das akustische Piezo-Sensor zählt und misst Staubpartikel automatisch. Fünf-stufiges Filtersystem fängt 99,99% aller Partikel bis 0,3 Mikrometer ein. Verwandelt sich in einen Handstaubsauger für Möbel und Auto.",
    originalPrice: 699.00,
    salePrice: 499.00,
    discount: 29,
    imageUrl: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800&q=80",
    category: "Haushalt",
    shopName: "MediaMarkt",
    affiliateLink: "https://mediamarkt.de",
    expiryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    isFeatured: true,
    rating: 4.8,
    features: [
      "Laser-Stauberkennung",
      "LCD Display mit Echtzeit-Daten",
      "60 Minuten Laufzeit",
      "99,99% Partikelfilterung"
    ]
  },
  {
    id: "11",
    slug: "yogamatte-pro-rutschfest",
    title: "Premium Yogamatte Pro XXL - 6mm rutschfest & nachhaltig",
    description: "Die perfekte Matte für deine Yoga-Praxis: 183cm x 61cm x 6mm bieten optimalen Komfort und Gelenkschutz. Das TPE-Material ist frei von PVC, Latex und schädlichen Chemikalien - gut für dich und die Umwelt. Die strukturierte Oberfläche garantiert perfekten Grip auch bei schweißtreibenden Sessions. Leicht zu reinigen mit feuchtem Tuch. Mit nur 1kg Gewicht und praktischer Tragetasche ideal für Yoga-Studio, Fitnessstudio oder zuhause. Vielseitig einsetzbar für Yoga, Pilates, Fitness und Meditation. In 8 trendigen Farben erhältlich.",
    originalPrice: 79.99,
    salePrice: 44.99,
    discount: 44,
    imageUrl: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80",
    category: "Sport",
    shopName: "Amazon",
    affiliateLink: "https://amazon.de",
    expiryDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    isFeatured: false,
    rating: 4.6,
    features: [
      "6mm Dicke für optimalen Komfort",
      "PVC & Latex frei - nachhaltig",
      "Rutschfeste strukturierte Oberfläche",
      "Mit Tragetasche"
    ]
  },
  {
    id: "12",
    slug: "whey-protein-isolat-schoko",
    title: "Premium Whey Protein Isolat Schokolade 1kg - 90% Protein",
    description: "Maximale Protein-Power für deine Fitness-Ziele: Mit 90% Proteingehalt und minimalem Fett- und Kohlenhydratanteil ideal für Muskelaufbau und Definition. Das Whey Isolat wird schnell vom Körper aufgenommen und versorgt deine Muskeln optimal nach dem Training. Enthält alle essentiellen Aminosäuren und BCAAs. Laktose- und glutenfrei, leicht verdaulich auch für empfindliche Mägen. Cremiger Schokoladen-Geschmack ohne künstliche Süßstoffe. Made in Germany mit höchsten Qualitätsstandards. Perfekt löslich in Wasser oder Milch. 33 Portionen pro Packung für langanhaltende Versorgung.",
    originalPrice: 49.99,
    salePrice: 34.99,
    discount: 30,
    imageUrl: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=800&q=80",
    category: "Sport",
    shopName: "Amazon",
    affiliateLink: "https://amazon.de",
    expiryDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
    isFeatured: false,
    rating: 4.7,
    features: [
      "90% Proteingehalt",
      "Laktose- und glutenfrei",
      "Made in Germany",
      "33 Portionen"
    ]
  }
];

export const getFeaturedDeals = (): Deal[] => {
  return DEALS.filter(deal => deal.isFeatured);
};

export const getDealBySlug = (slug: string): Deal | undefined => {
  return DEALS.find(deal => deal.slug === slug);
};

export const getDealsByCategory = (category: Category): Deal[] => {
  return DEALS.filter(deal => deal.category === category);
};

export const getSimilarDeals = (currentDeal: Deal, limit: number = 3): Deal[] => {
  return DEALS
    .filter(deal => deal.id !== currentDeal.id && deal.category === currentDeal.category)
    .slice(0, limit);
};
