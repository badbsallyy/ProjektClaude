# 🎯 DealsHub - Deals-Blog Website mit Aceternity UI

Eine moderne, vollständig funktionsfähige Deals-Blog-Website gebaut mit **Next.js 14**, **TypeScript**, **Tailwind CSS** und **Aceternity UI** Komponenten.

## ✨ Features

- 🎨 **Moderne UI** mit Aceternity UI Komponenten
- 🌓 **Dark Mode** mit localStorage Persistenz
- 📱 **Fully Responsive** - optimiert für Mobile, Tablet und Desktop
- ⚡ **Performance-optimiert** mit Next.js 14 App Router
- 🎭 **Animationen** mit Framer Motion
- 🔍 **SEO-optimiert** mit Meta Tags und Open Graph
- 🎯 **Statische Daten** - keine externe API benötigt
- ⏱️ **Live Countdown Timer** für Deal-Ablaufzeiten
- 🏷️ **Kategorie-Filter** und Sortierung
- 📝 **Blog-System** mit vollständigen Artikeln
- 🔗 **Affiliate-Links** für jeden Deal

## 🚀 Quick Start

### Voraussetzungen

- Node.js 18+ installiert
- npm oder yarn

### Installation

```bash
# Repository klonen
git clone <repository-url>
cd deals-blog

# Dependencies installieren
npm install

# Development Server starten
npm run dev
```

Die Website ist jetzt verfügbar unter [http://localhost:3000](http://localhost:3000)

### Build für Production

```bash
# Production Build erstellen
npm run build

# Production Server starten
npm start
```

## 📁 Projektstruktur

```
deals-blog/
├── app/
│   ├── layout.tsx              # Root Layout mit Navbar & Footer
│   ├── page.tsx                # Homepage mit Hero & Featured Deals
│   ├── globals.css             # Globale Styles & Tailwind
│   ├── deals/
│   │   ├── page.tsx           # Deals-Übersicht mit Filtern
│   │   └── [slug]/
│   │       └── page.tsx       # Deal-Detailseite
│   └── blog/
│       ├── page.tsx           # Blog-Übersicht
│       └── [slug]/
│           └── page.tsx       # Blog-Artikel-Detailseite
├── components/
│   ├── ui/                     # Aceternity UI Komponenten
│   │   ├── aurora-background.tsx
│   │   ├── card-hover-effect.tsx
│   │   ├── sparkles.tsx
│   │   ├── background-gradient.tsx
│   │   ├── moving-border.tsx
│   │   ├── floating-navbar.tsx
│   │   ├── background-beams.tsx
│   │   └── meteors.tsx
│   ├── deals/
│   │   ├── DealCard.tsx       # Einzelne Deal-Karte
│   │   ├── DealGrid.tsx       # Grid-Layout für Deals
│   │   ├── DealHero.tsx       # Hero Section Homepage
│   │   └── CountdownTimer.tsx # Countdown für Deal-Ablauf
│   ├── blog/
│   │   ├── BlogCard.tsx       # Blog-Artikel-Karte
│   │   └── BlogGrid.tsx       # Grid für Blog-Artikel
│   └── layout/
│       ├── Navbar.tsx         # Navigation mit Dark Mode
│       └── Footer.tsx         # Footer mit Newsletter
├── lib/
│   ├── data/
│   │   ├── deals.ts           # 12 vollständige Deal-Beispiele
│   │   └── blog.ts            # 6 vollständige Blog-Artikel
│   └── utils.ts               # Helper-Funktionen
├── types/
│   └── index.ts               # TypeScript Interfaces
└── public/
```

## 🎨 Verwendete Aceternity UI Komponenten

### 1. Aurora Background
**Datei:** `components/ui/aurora-background.tsx`
**Verwendet in:** Homepage Hero Section
**Effekt:** Animierter Aurora-Gradient-Hintergrund

### 2. Card Hover Effect
**Datei:** `components/ui/card-hover-effect.tsx`
**Verwendet in:** DealCard, BlogCard
**Effekt:** 3D-Hover-Animation für Karten

### 3. Moving Border
**Datei:** `components/ui/moving-border.tsx`
**Verwendet in:** CTA-Buttons, Deal-Links, Newsletter-Input
**Effekt:** Animierte leuchtende Border

### 4. Sparkles
**Datei:** `components/ui/sparkles.tsx`
**Verwendet in:** Überschriften auf der Homepage
**Effekt:** Funkelnde Partikel-Animation

### 5. Background Gradient
**Datei:** `components/ui/background-gradient.tsx`
**Verwendet in:** Deal-Cards, Blog-Cards
**Effekt:** Animierter Gradient-Hintergrund

### 6. Floating Navbar
**Datei:** `components/ui/floating-navbar.tsx`
**Verwendet in:** Hauptnavigation
**Effekt:** Floating Navigation die beim Scrollen erscheint/verschwindet

### 7. Background Beams
**Datei:** `components/ui/background-beams.tsx`
**Verwendet in:** Blog-Übersichtsseite Hero
**Effekt:** Vertikale animierte Lichtstrahlen

### 8. Meteors
**Datei:** `components/ui/meteors.tsx`
**Verwendet in:** Optionale Hintergrund-Effekte
**Effekt:** Fallende Meteor-Animation

## 📊 Daten-Management

### Deals hinzufügen

Öffne `lib/data/deals.ts` und füge ein neues Deal-Objekt zum `DEALS` Array hinzu:

```typescript
{
  id: "13",
  slug: "produkt-name",
  title: "Produktname - Beschreibung",
  description: "Ausführliche Beschreibung (50-80 Wörter)...",
  originalPrice: 199.99,
  salePrice: 99.99,
  discount: 50,
  imageUrl: "https://images.unsplash.com/...",
  category: "Elektronik", // Elektronik | Mode | Gaming | Haushalt | Sport
  shopName: "Amazon",
  affiliateLink: "https://...",
  expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  isFeatured: true,
  rating: 4.5,
  features: [
    "Feature 1",
    "Feature 2",
    "Feature 3"
  ]
}
```

### Blog-Artikel hinzufügen

Öffne `lib/data/blog.ts` und füge ein neues Post-Objekt zum `BLOG_POSTS` Array hinzu:

```typescript
{
  id: "7",
  slug: "artikel-slug",
  title: "Artikel-Titel",
  excerpt: "Kurze Zusammenfassung (100 Wörter)...",
  content: `Vollständiger Artikel-Content mit Markdown-Unterstützung...

## Überschrift 1
Content...

### Unterüberschrift
Content...`,
  imageUrl: "https://images.unsplash.com/...",
  author: "Autorenname",
  publishedDate: "2024-11-20",
  readTime: 8,
  tags: ["Tag1", "Tag2"]
}
```

## 🎨 Styling & Theming

### Farben anpassen

Bearbeite `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    DEFAULT: 'hsl(var(--primary))',
    foreground: 'hsl(var(--primary-foreground))',
  },
  // Weitere Farben...
}
```

Oder passe CSS-Variablen in `app/globals.css` an:

```css
:root {
  --primary: 142 76% 36%;
  --primary-foreground: 144 61% 20%;
  /* Weitere Variablen... */
}
```

### Dark Mode

Dark Mode wird automatisch über `localStorage` gespeichert. Toggle-Button ist in der Navbar integriert.

## 🔧 Konfiguration

### Next.js Config

**Datei:** `next.config.js`

Domains für externe Bilder hinzufügen:

```javascript
images: {
  domains: [
    'images.unsplash.com',
    'example.com'
  ],
}
```

### TypeScript Config

**Datei:** `tsconfig.json`

Path-Aliase sind bereits konfiguriert:
- `@/*` → Root-Verzeichnis

## 📱 Responsive Breakpoints

```css
Mobile:  < 640px   (1 Spalte)
Tablet:  640-1024px (2 Spalten)
Desktop: > 1024px   (3 Spalten)
```

## ⚡ Performance-Tipps

1. **Bilder:** Alle Bilder nutzen `next/image` mit automatischer Optimierung
2. **Lazy Loading:** Deal-Cards außerhalb des Viewports werden lazy geladen
3. **Code Splitting:** Automatisch durch Next.js App Router
4. **Caching:** Browser-Caching für statische Assets

## 🚀 Deployment

### Vercel (empfohlen)

```bash
# Vercel CLI installieren
npm i -g vercel

# Projekt deployen
vercel
```

### Andere Plattformen

1. Build erstellen: `npm run build`
2. `out` oder `.next` Ordner auf Server hochladen
3. `npm start` auf Server ausführen

## 🛠️ Technologie-Stack

| Technology       | Version | Zweck                           |
|------------------|---------|--------------------------------|
| Next.js          | 14.2+   | React Framework                |
| React            | 18.3+   | UI Library                     |
| TypeScript       | 5.7+    | Type Safety                    |
| Tailwind CSS     | 3.4+    | Styling                        |
| Framer Motion    | 11+     | Animations                     |
| Lucide React     | Latest  | Icons                          |

## 📝 Checkliste: Vor dem Go-Live

- [ ] Affiliate-Links durch echte Links ersetzen
- [ ] Eigene Bilder hochladen (aktuell Unsplash Platzhalter)
- [ ] Meta-Descriptions für SEO optimieren
- [ ] Google Analytics oder andere Tracking-Tools einbinden
- [ ] Newsletter-Formular mit echtem Backend verbinden
- [ ] Impressum & Datenschutz-Seiten erstellen
- [ ] Cookie-Banner implementieren (DSGVO)
- [ ] Favicon und App-Icons hinzufügen
- [ ] Sitemap generieren
- [ ] robots.txt erstellen

## 🐛 Bekannte Einschränkungen

- **Keine echte Datenbank:** Alle Daten sind statisch in TypeScript-Dateien
- **Keine Benutzer-Authentifizierung:** Keine Login-Funktion
- **Keine Admin-Panel:** Deals müssen manuell im Code hinzugefügt werden
- **Newsletter-Formular:** Aktuell nur UI, kein Backend
- **Social Sharing:** Links sind funktional, aber nicht getestet

## 🔮 Mögliche Erweiterungen

- [ ] **CMS Integration** (Contentful, Sanity, Strapi)
- [ ] **Suche** mit Algolia oder Meilisearch
- [ ] **Notifications** für neue Deals
- [ ] **User Accounts** mit Favoriten & Watchlists
- [ ] **Comments** auf Blog-Artikeln
- [ ] **Deal-Submission** - User können Deals vorschlagen
- [ ] **API Routes** für Newsletter-Anmeldung
- [ ] **i18n** für mehrsprachige Unterstützung

## 📄 Lizenz

Dieses Projekt ist für den privaten und kommerziellen Gebrauch frei verfügbar.

## 🤝 Credits

- **Aceternity UI:** [ui.aceternity.com](https://ui.aceternity.com)
- **Icons:** Lucide React
- **Bilder:** Unsplash (Platzhalter)

## 💬 Support & Feedback

Bei Fragen oder Problemen:
1. Check die Dokumentation oben
2. Prüfe ob Dependencies installiert sind
3. Stelle sicher dass Node.js 18+ läuft

---

**Erstellt mit ❤️ und Next.js 14**
