# LinkedLadders 🐍🪜

A real-time, responsive multiplayer Snakes & Ladders game designed for seamless play across phones, tablets, and desktops.

## 🚀 The Vision
LinkedLadders isn't just a board game; it's a demonstration of real-time state synchronization. Players can host a game, receive a unique 4-digit invite code, and challenge friends across any device without a page refresh.

## 🛠️ The Tech Stack
| Layer | Technology |
| :--- | :--- |
| **Frontend** | React.js & Framer Motion (Animations) |
| **Styling** | Tailwind CSS (Mobile-First Design) |
| **Backend** | Node.js & Express |
| **Real-Time** | Socket.io |

## 🕹️ Features
- **Code-Based Matchmaking:** Host and join rooms via 4-digit session IDs.
- **Cross-Platform:** Responsive 10x10 grid that scales for any screen size.
- **Cheating Prevention:** Dice rolls and move calculations are handled server-side.
- **Fluid Animations:** Smooth transitions for player movement and snake slides.

## 📂 Project Structure
- `/client`: React frontend and UI assets.
- `/server`: Node.js backend and socket logic.
