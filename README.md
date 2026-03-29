# 🚀 NASA Space Dashboard

<div align="center">

![NASA](https://img.shields.io/badge/NASA-API-blue?style=for-the-badge&logo=nasa)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**Explore the cosmos from your browser!** A modern, visually stunning dashboard built with NASA's Open APIs.

[Features](#-features) • [Screenshots](#-screenshots) • [Installation](#-installation) • [APIs](#-apis-used)

</div>

---

## ✨ Features

### 🌌 Astronomy Picture of the Day (APOD)
- Daily stunning space imagery curated by NASA
- HD viewing support
- Detailed scientific explanations
- Video support for special days

### ☄️ Near Earth Object Tracker
- Real-time asteroid tracking
- Size visualization based on actual diameter
- Distance and velocity data
- Hazardous asteroid warnings with visual indicators

### 🔴 Mars Exploration Hub
- Curiosity & Perseverance rover information
- Real Mars surface photos
- Mars quick facts (temperature, year length, distance)
- Ingenuity helicopter mission stats

## 🎨 Design Highlights

| Feature | Description |
|---------|-------------|
| 🌑 Dark Theme | Deep space-inspired color palette |
| ⭐ Animated Stars | 3-layer parallax starfield effect |
| 🔮 Glassmorphism | Modern frosted glass card design |
| ✨ Glow Effects | Neon cyan & purple accents |
| 📱 Responsive | Mobile-first, works on all devices |
| 🔤 Space Typography | Orbitron + Exo 2 fonts |

---

## 📸 Screenshots

### Asteroid Tracker
![Asteroids](./screenshots/asteroids.png)
*Real-time Near Earth Object monitoring with hazard detection*

### Mars Exploration
![Mars](./screenshots/mars.png)
*Rover information and Mars surface imagery*

### APOD
![APOD](./screenshots/apod.png)
*Daily astronomy picture with detailed explanation*

---

## 🛠 Installation

### Prerequisites
- Node.js 16+
- npm or yarn

### Quick Start

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/nasa-space-dashboard.git

# Navigate to project
cd nasa-space-dashboard

# Install dependencies
npm install

# Start development server
npm start
```

App will open at `http://localhost:3000`

### API Key Setup

The project works with `DEMO_KEY` but has rate limits (30 req/hour).

For unlimited access:
1. Get a free key at [api.nasa.gov](https://api.nasa.gov)
2. Update `src/App.jsx`:

```javascript
const NASA_API_KEY = 'your_api_key_here';
```

---

## 🔌 APIs Used

| API | Description | Data |
|-----|-------------|------|
| **APOD** | Astronomy Picture of the Day | Daily curated space imagery |
| **NeoWs** | Near Earth Object Web Service | Asteroid tracking data |
| **Mars Rover** | Mars Exploration Program | Surface photos & mission info |

📖 Full documentation: [api.nasa.gov](https://api.nasa.gov)

---

## 📁 Project Structure

```
nasa-space-dashboard/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── App.jsx             # Main React component
│   ├── App.css             # All styles (685 lines of space magic ✨)
│   └── index.js            # Entry point
├── screenshots/            # Project screenshots
├── package.json
└── README.md
```

---

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload 'build' folder to Netlify
```

### GitHub Pages
```bash
npm install gh-pages --save-dev
# Add to package.json: "homepage": "https://username.github.io/nasa-space-dashboard"
npm run build
npx gh-pages -d build
```

---

## 🛣 Roadmap

- [ ] APOD date picker / archive browser
- [ ] Favorite photos with localStorage
- [ ] Asteroid search by name
- [ ] More rover options (Opportunity, Spirit)
- [ ] Dark/Light theme toggle
- [ ] PWA support

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repo
2. Create your branch (`git checkout -b feature/cool-feature`)
3. Commit changes (`git commit -m 'Add cool feature'`)
4. Push (`git push origin feature/cool-feature`)
5. Open a Pull Request

---

## 📝 License

MIT License - feel free to use this project for learning or portfolio!

---

## 🙏 Acknowledgments

- [NASA Open APIs](https://api.nasa.gov) - Amazing free space data
- [Google Fonts](https://fonts.google.com) - Orbitron & Exo 2
- Space exploration teams at NASA/JPL

---

<div align="center">

Made with 💜 and mass amounts of ☕

</div>