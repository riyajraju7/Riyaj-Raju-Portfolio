# Riyaj — Creative Designer Portfolio (React)

A pixel-accurate, responsive Hero section design faithfully reproduced from your Adobe Illustrator (`Raju_Website.ai`) and provided assets. Built with modern, modular **React**, CSS variables, and the authentic **Bageba** custom display font.

---

## ⚡ Instant Preview (Zero Setup Needed)

You can preview the live website right now in your browser:
- **Double-click `index.html` in Finder**, or run in terminal:
  ```bash
  open index.html
  ```
The site will run immediately with full React interactivity in Chrome, Safari, or Edge without needing any installation.

---

## 🛠️ Development with Vite (Optional)

If you have Node.js installed and want standard local hot-reloading:
```bash
# 1. Install dependencies
npm install

# 2. Start Vite dev server
npm run dev
# Then open http://localhost:3000
```

---

## 🎨 Features & Design Details Implemented

1. **Floating Capsule Navbar**:
   - Signature orange-bordered floating capsule with subtle blur.
   - **Logo**: Stylized "R" badge + "Riyaj" brand mark.
   - **Navigation links**: `Home`, `About`, `Projects`, `Services`, `Blogs` with smooth hover states.
   - **Contact Me button**: Solid black pill button opening an interactive contact modal.
   - **Mobile Menu**: Responsive slide-down drawer with hamburger toggle.

2. **Hero Centerpiece**:
   - **Greeting Tag**: Orange horizontal bar + `Hello There!`.
   - **Main Headline**: `I'm Riyaj` using your transparent asset and high-res vector typography.
   - **Subtitle**: `Creative Designer` in clean grotesque typography.
   - **Portrait Cutout**: Centered cutout photo of you wearing the NY Yankees cap.
   - **Dual Action Button**:
     - Left black pill: `Portfolio` in authentic **Bageba** font + orange circular arrow button `(→)`.
     - Right white pill: `Hire Me` in orange **Bageba** font with border.

3. **Left Column (Quote & Statement)**:
   - Signature orange quotation mark `“`.
   - Statement:
     > *"Passion for transforming - ideas into visually striking realities"*

4. **Right Column (Skills Cloud)**:
   - Staggered pill badges matching the design:
     - `Graphic Design` (Dark) & `Motion Design` (Orange)
     - `Illustration` (Dark), `Branding` (Orange) & `Story Telling` (Dark)

5. **Atmospheric Orange Glow & Bottom Marquee**:
   - Smooth orange ambient gradient radiating upwards behind the chest.
   - Solid black bottom marquee bar with infinite scrolling ticker in **Bageba** font:
     `Creative Design ★ Story Telling ★ Branding ★ Motion Design ★ ...`

---

## ✏️ How to Edit Later

### 1. Edit Content in 1 File
Open [`src/data/portfolioData.js`](./src/data/portfolioData.js) to change any text, quote, greeting, title, or skills:
```javascript
export const portfolioData = {
  personal: {
    greeting: "Hello There!",
    title: "Creative Designer",
    quote: {
      line1: "Passion for transforming -",
      line2: "ideas into visually striking",
      line3: "realities",
    },
  },
  // Add or edit skill tags:
  skillPills: [
    { name: "Graphic Design", variant: "dark" },
    { name: "Motion Design", variant: "orange" },
    // ...
  ]
};
```

### 2. Edit React Components
- [`src/components/Navbar.jsx`](./src/components/Navbar.jsx) — Floating capsule navigation & mobile drawer.
- [`src/components/Hero.jsx`](./src/components/Hero.jsx) — Main hero section orchestrator.
- [`src/components/DualButton.jsx`](./src/components/DualButton.jsx) — `Portfolio (→)` & `Hire Me` button capsule.
- [`src/components/QuoteBox.jsx`](./src/components/QuoteBox.jsx) — Left quotation box.
- [`src/components/SkillPills.jsx`](./src/components/SkillPills.jsx) — Right floating skills pills.
- [`src/components/MarqueeTicker.jsx`](./src/components/MarqueeTicker.jsx) — Infinite bottom ticker bar.
- [`src/components/ContactModal.jsx`](./src/components/ContactModal.jsx) — Interactive contact dialog.

### 3. Change Colors & Tailwind Styles
You can customize colors, keyframes, and utilities in [`tailwind.config.js`](./tailwind.config.js) and [`src/styles/index.css`](./src/styles/index.css):
```javascript
// tailwind.config.js
colors: {
  orange: {
    DEFAULT: '#ff4b1e', // Brand signature orange
  },
  dark: {
    DEFAULT: '#121214',
    pure: '#000000',
  },
  canvas: '#f2f2f2',
}
```

---

## 📁 Project Structure

```
├── index.html                   # HTML entry with instant browser runner, Tailwind CDN & Vite support
├── package.json                 # React 18, Vite & Tailwind CSS configuration
├── tailwind.config.js           # Tailwind CSS configuration with brand tokens
├── postcss.config.js            # PostCSS configuration for Tailwind & Autoprefixer
├── vite.config.js               # Vite config
├── README.md                    # Documentation & editing guide
├── src/
│   ├── main.jsx                 # React root mount
│   ├── App.jsx                  # Main App component
│   ├── data/
│   │   └── portfolioData.js     # Single-source data configuration
│   ├── components/
│   │   ├── Navbar.jsx           # Floating capsule navigation
│   │   ├── Hero.jsx             # Hero section
│   │   ├── DualButton.jsx       # Portfolio & Hire Me dual button
│   │   ├── QuoteBox.jsx         # Left quote
│   │   ├── SkillPills.jsx       # Right skill tags
│   │   ├── MarqueeTicker.jsx    # Bottom scrolling ticker
│   │   └── ContactModal.jsx     # Contact dialog popup
│   ├── styles/
│   │   └── index.css            # Tailwind directives, Bageba font, animations
│   └── assets/
│       ├── fonts/
│       │   └── Bageba-Regular.ttf # Authentic custom display font
│       └── images/
│           ├── riyaj-portrait.png # Transparent cutout portrait
│           ├── im-riyaj.png       # Transparent "I'm Riyaj" headline
│           └── riyaj-logo.png     # Transparent header logo
```

