# Design Dreams 🚗✨

A web-based platform where people can **design, visualize, and test their car creations** in real-time with physics simulation.

## Features

### 🎨 Car Designer
- **Real-time 3D Visualization** — See your design update instantly as you adjust parameters
- **Body Dimensions** — Control length, width, and height
- **Wheel Configuration** — Adjust wheel radius and width  
- **Engine & Performance** — Set horsepower and vehicle mass
- **Color Customization** — Pick any color for your car body
- **Performance Stats** — View power-to-weight ratio and estimated 0-60 time

### 🏁 Physics Simulation & Testing
- **Realistic Physics** — Gravity, friction, and acceleration
- **Interactive Controls** — Drive your car with keyboard (Arrow Keys or WASD)
- **3D Environment** — Test on a virtual track with grid reference
- **Orbital Camera** — Rotate view with mouse drag, zoom in/out

## Tech Stack

- **Frontend:** Next.js 15 + React 19
- **3D Graphics:** Three.js + React Three Fiber
- **Physics:** Cannon.js
- **State:** Zustand
- **Styling:** Tailwind CSS
- **Language:** TypeScript

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to begin.

## Controls

- **W / ⬆️** — Forward acceleration
- **S / ⬇️** — Reverse
- **A / ⬅️** — Turn left
- **D / ➡️** — Turn right
- **Mouse Drag** — Rotate view
- **Mouse Scroll** — Zoom
- **Green Button** — Start simulation
- **Sliders** — Adjust design (disabled during simulation)

## Future

- Multiplayer design collaboration
- Track builder
- Design marketplace
- Buildings & structures
- VR/AR previews
- Manufacturing integration

---

Built by Ben Lange-Bartels
