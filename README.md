# Randomizer 🎲 – Precision & Chaos, Controlled

[![Figma Community](https://img.shields.io/badge/Figma-Community-18A0FB?style=for-the-badge&logo=figma&logoColor=white)](https://www.figma.com/community/plugin/1585428347721544453/randomizer)

A powerful and intuitive Figma plugin to quickly inject life into your designs by randomizing layer properties. Designed for generative layouts, wrapped in a clean, native-feeling UI that just works.

## Why I built this?

To be honest, I got a bit frustrated. I looked around the community and found that plugins usually fell into two categories: either they looked great but only did one simple thing, or they had a ton of features but looked terrible and were clunky to use.

I didn’t want to waste time researching for hours to find "the perfect one", so I decided to build it myself. **Randomizer** is the result - a plugin designed to have exactly the features you actually need, ensuring elements rotate and scale exactly from their center without that annoying "drift".

## Key Features

- **🎯 Smart Selection**
  - Automatically dives into Frames and Groups to randomize their children, respecting your hierarchy immediately.
  - **Target Layers Directly**: A dedicated option to treat Groups/Frames as single objects instead of containers.

- **📍 Dual Position Modes**
  - **Relative**: Jitter items slightly (e.g., +/- 10px) for a natural, organic look.
  - **Absolute**: Shuffle items completely randomly within the bounds of their parent frame.

- **📐 Precision Rotation & Scaling**
  - Uses advanced matrix math to ensure elements rotate and scale exactly from their center point.
  - Unlike common tools, this prevents "drift" where items shift position when their size or angle changes.

- **💧 Opacity Control**
  - Create depth by randomizing transparency ranges (e.g., 50% to 100%).

## How to Use

1. **Select** your layers (or a Frame containing layers).
2. **Choose** your parameters (Position, Rotation, Opacity, Size).
3. **Hit Randomize**.

## Installation (For Developers)

1. Clone this repository.
2. Run `npm install` to install dependencies.
3. In Figma, go to `Plugins -> Development -> New Plugin...`.
4. Click "Link existing plugin" and select the `manifest.json` file.

## Technologies Used
- **TypeScript** for plugin logic and matrix calculations.
- **HTML/CSS** for the modern, Figma-themed UI.
- **Figma Plugin API** for document manipulation.

---
*Simple, fast, and exactly what I needed. Hopefully, it’s exactly what you need too.*
