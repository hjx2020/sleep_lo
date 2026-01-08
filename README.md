# Sleep Lo 🌙

**Your Personal Sanctuary for Sleep & Relaxation.**

Sleep Lo is a vibecoded glassmorphic white noise and ambient sound generator designed to help you focus, relax, or sleep better. Built with React, TypeScript, and the Web Audio API, the project was rapidly prototyped through exploratory, iterative ("vibe-driven") development, delivering high-fidelity audio with zero looping artifacts for generated noise.

<p align="center">
  <img src="docs/preview.png" width="75%" alt="Sleep Lo Desktop" />
  &nbsp;
  <img src="docs/preview_ios.png" width="20%" alt="Sleep Lo Mobile" />
</p>

## ✨ Features

- **High-Fidelity Audio Engine**:
  - Procedurally generated **White**, **Pink**, and **Brown** noise (no loops, purely synthesized).
  - High-quality stereo environment samples: **Rain**, **Wind**, **Fire**, **Cafe**, **Bird**.
- **Multi-Track Mixing**: Independent volume controls for every sound source to create your perfect soundscape.
- **Dynamic Theming**: The UI background can morph its hue over time, creating a soothing visual experience.
- **Sleep Timer**: Built-in countdown timer (15m, 30m, 45m, 60m, or custom) with gentle audio fade-out.
- **Profile System**: Save and instantly recall your favorite sound mixes.
- **Multi-Language Support**: Native support for **English 🇺🇸**, **Chinese (中文) 🇨🇳**, and **French (Français) 🇫🇷**.
- **Mobile Optimized**:
  - Fully responsive design.
  - **iOS Dynamic Island** support (safe-area aware).
  - Native iOS/Android builds via Capacitor.

## 🛠 Tech Stack

- **Core**: [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: Vanilla CSS (CSS Modules, Glassmorphism effects)
- **Audio**: [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API) (Real-time synthesis & mixing)
- **State Management**: React Hooks + Context API
- **Mobile Runtime**: [Capacitor](https://capacitorjs.com/)

## 🚀 Getting Started

### Prerequisites

- Node.js (v16+)
- Xcode (for iOS build)
- Android Studio (for Android build)

### Web Development

1. **Clone the repository**:
   ```bash
   git clone https://github.com/hjx2020/sleep-lo.git
   cd sleep-lo
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

### Mobile Development (iOS/Android)

Sleep Lo uses Capacitor to wrap the web application into a native binary.

1. **Build the web project**:
   ```bash
   npm run build
   ```

2. **Sync with native projects**:
   ```bash
   npx cap sync
   ```

3. **Run on iOS**:
   ```bash
   npx cap open ios
   ```
   *Then run the app using the Play (▶️) button in Xcode.*

4. **Run on Android**:
   ```bash
   npx cap open android
   ```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Environmental sound samples provided by [FreeSound](https://freesound.org) (Royalty Free).
- Icons provided by [Phosphor Icons](https://phosphoricons.com/).
