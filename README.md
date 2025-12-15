# Pepsi Landing Page 🥤

Një faqe moderne dhe interaktive për Pepsi me animacione të avancuara dhe dizajn responsive.

## ✨ Karakteristikat

- **Animacione të Bukura**: Përdor GSAP dhe ScrollTrigger për animacione fluide
- **Dizajn Responsive**: Funksionon në të gjitha pajisjet (desktop, tablet, mobile)
- **Menu Mobile**: Menu moderne me animacion për pajisje mobile
- **Efekte Vizuale**: Flluska, valë, dhe efekte të tjera interaktive
- **Optimizuar për Performance**: Kodet e optimizuara për shpejtësi maksimale
- **Accessible**: Mbështet screen readers dhe reduced motion preferences
- **SEO Friendly**: Meta tags të optimizuara për motorët e kërkimit

## 🚀 Si të Filloni

### Parakushtet

- Node.js (v14 ose më i ri)
- npm ose yarn

### Instalimi

1. Klononi projektin:
```bash
git clone [repository-url]
cd Pepsi
```

2. Instaloni varësitë:
```bash
npm install
```

3. Filloni serverin e zhvillimit:
```bash
npm run dev
```

4. Hapni shfletuesin në `http://localhost:5173`

### Build për Prodhim

```bash
npm run build
```

Fajllat e build-it do të gjenden në dosjen `dist/`.

## 📁 Struktura e Projektit

```
Pepsi/
├── index.html          # HTML kryesor
├── main.js            # JavaScript logjika dhe animacionet
├── style.css          # Stilet CSS
├── package.json       # Konfigurimet e projektit
└── public/
    └── assets/        # Imazhet dhe asetet
        ├── pepsi-logo.png
        ├── pepsi-blue-can.png
        ├── pepsi-max-can.png
        └── pepsi-glass.png
```

## 🎨 Seksionet

1. **Hero Section**: Logo animuar dhe slogan me efekt paralaks
2. **Products Section**: Transicion dinamik ndërmjet produkteve
3. **Experience Section**: Valë likuide dhe got me akull

## ⚙️ Teknologjitë e Përdorura

- **HTML5**: Struktura semantike
- **CSS3**: Stilizim modern me CSS Variables dhe Grid/Flexbox
- **JavaScript (ES6+)**: Logjika dhe interaktivitet
- **GSAP**: Biblioteka për animacione
- **Vite**: Build tool modern dhe i shpejtë

## 🔧 Optimizimet

- **Performance**:
  - Lazy loading për imazhet
  - Throttling për event listeners
  - Limitim i elementeve të animuara
  - Will-change për animacione më të shpejta

- **Accessibility**:
  - ARIA labels dhe roles
  - Keyboard navigation
  - Screen reader support
  - Reduced motion support

- **SEO**:
  - Meta tags
  - Semantic HTML
  - Alt text për imazhet
  - Proper heading hierarchy

## 📱 Responsive Design

Projekti mbështet tre breakpoints kryesore:
- Desktop: > 768px
- Tablet: 481px - 768px
- Mobile: ≤ 480px

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 Liçensa

Ky projekt është i mbrojtur nga të drejtat e autorit.

## 👨‍💻 Zhvilluar me ❤️

Përmirësuar për performance maksimale, accessibility, dhe përvojë përdoruesi të shkëlqyer.
