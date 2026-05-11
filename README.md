[README.md](https://github.com/user-attachments/files/27592231/README.md)
# 🍳 Astro Chef: Galactic Kitchen Crisis

> A 2D browser-based arcade game built with HTML5 Canvas and vanilla JavaScript.  
> Catch cosmic ingredients, dodge space hazards, and survive the galactic kitchen!

---

## 🎮 Play the Game

**[▶ Play Now on GitHub Pages](https://fatmakmmlogl.github.io/astro-chef)**

---

## 📖 Story

You are the galaxy's only chef aboard a drifting space station.  
Ingredients teleport in from alien planets — but so do cosmic hazards.  
Catch the good stuff with your tray and dodge the bad stuff to keep cooking!

---

## 🕹️ Controls

| Key | Action |
|-----|--------|
| `←` Arrow Left | Move tray left |
| `→` Arrow Right | Move tray right |
| `SPACE` / `ENTER` | Start / Restart game |

---

## ✨ Features

- 🎯 **Combo system** — catch 5 in a row for ×2, 10 in a row for ×3 multiplier
- ⚡ **Increasing difficulty** — fall speed and spawn rate scale over time
- ❤️ **3 lives** — lose one each time a hazard hits you
- 🌌 **Space theme** — starfield background, space chef character
- 📱 **No install needed** — runs entirely in the browser

---

## 🪐 Falling Objects

| Object | Symbol | Type | Points |
|--------|--------|------|--------|
| Space Cheese | 🟡 C | Good | +10 |
| Moon Mushroom | 🟢 M | Good | +15 |
| Star Spice | ⭐ ★ | Good | +25 |
| Meteor | 🔴 ☄ | Hazard | -1 life |
| Black Hole | ⚫ ⬤ | Hazard | -1 life |

---

## 📈 Difficulty Scaling

| Time | Changes |
|------|---------|
| 0 – 10s | Slow fall speed, mostly good items |
| 10 – 20s | Speed increases, more hazards |
| 20 – 30s | Faster spawn rate |
| 30s+ | Max chaos mode |

---

## 🗂️ Project Structure

```
astro-chef/
├── index.html   # Game canvas and page setup
└── game.js      # All game logic — loop, rendering, collision, input
```

---

## 🖥️ Graphics Concepts Used

- **Canvas 2D API** — all rendering via `ctx.arc`, `ctx.fillRect`, `ctx.fillText`
- **Animation loop** — smooth 60fps via `requestAnimationFrame`
- **AABB Collision Detection** — tray vs. falling object bounding boxes
- **Game State Machine** — `start → playing → gameover` flow
- **Procedural background** — randomized star particles on every session

---

## 🚀 Run Locally

No dependencies needed. Just clone and open:

```bash
git clone https://github.com/fatmakmmlogl/astro-chef.git
cd astro-chef
```

Then open `index.html` in your browser — or use a local server:

```bash
npx serve .
# → http://localhost:3000
```

---

## 👨‍🍳 Team

| Name | Student ID |
|------|------------|
| Emir Kaan Yalkun | 220303017 |
| Fatma Kamiloğlu | 210303033 |

---

## 📚 Course

**Computer Graphics** — Spring 2026
