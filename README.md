# Little Explorers – Preschool Interactive Game Booth

An interactive, offline-capable preschool learning booth built with **Next.js**, **React**, **TypeScript**, and **Tailwind CSS**, supporting **English**, **தமிழ் (Tamil)**, and **සිංහල (Sinhala)**.

## Features
- **8 Unique Learning Games**:
  1. **Jungle Adventure**: 5 interactive activities (Safe Path selection, Monkey's Favourite Food, Counting Bananas, Bucket & Patching a Hole, Identifying Red).
  2. **Puzzle World**: Shape & pattern completion across multiple levels.
  3. **Memory Challenge**: 3D card-flipping matching pairs.
  4. **Sorting Station**: Drag-and-drop / tap classification into Fruits, Animals, Shapes, and Vehicles baskets.
  5. **Drawing & Tracing**: Touch and mouse tracing over dotted shapes with rainbow colours and clear/complete controls.
  6. **Maze Adventure**: Multi-level grid maze guiding the bunny to the carrot while avoiding hazards.
  7. **Sound Detective**: Web Audio API synthesized sound clues with picture choices.
  8. **Daily Routine**: Morning-to-night sequencing (Wake Up, Brush Teeth, Eat Breakfast, Go to School, Go to Sleep).
- **Trilingual Support**: Live switching across English (`en`), Tamil (`ta`), and Sinhala (`si`) across the entire interface and Web Speech API voice prompts.
- **10-Minute Per-Game Timer & LocalStorage**: Dedicated countdown timer per session and local star persistence without requiring an API key or internet connection.

## Run Locally with PowerShell
```powershell
cd little-explorers
npm install
npm run dev
```
Open `http://localhost:3000` in your browser.
