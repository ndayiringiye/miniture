# Animiture - React + Tailwind CSS

A modern furniture e-commerce website built with React.js and Tailwind CSS.

## Features

- 🎨 Modern UI with Tailwind CSS
- ⚡ Fast performance with Vite
- 📱 Fully responsive design
- 🛒 Product catalog with filtering
- 🎠 Hero slider with Swiper
- 🎯 Category navigation
- 📧 Contact form

## Tech Stack

- React 18
- Tailwind CSS
- React Router DOM
- Swiper (for sliders)
- React Icons
- Vite

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── HeroSlider.jsx
│   ├── CategoryBanner.jsx
│   └── ProductCard.jsx
├── pages/
│   ├── Home.jsx
│   ├── Catalog.jsx
│   └── Contact.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Customization

### Colors

Edit `tailwind.config.js` to customize the color scheme:

```js
colors: {
  primary: '#FFA832',
  secondary: '#181818',
  accent: '#108474',
}
```

### Fonts

The project uses the Outfit font family from Google Fonts. You can change it in `src/index.css`.

## License

MIT
