# AuraFit - AI Wellness Companion

**Privacy-first AI health and fitness assistant running entirely in your browser**

[![RunAnywhere](https://img.shields.io/badge/Powered%20by-RunAnywhere-FF5500?style=flat-square)](https://docs.runanywhere.ai)
[![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

![AuraFit](https://img.shields.io/badge/✨-AuraFit-6366f1?style=for-the-badge)

---

## 🌟 Features

### 🎙️ Voice AI Assistant
- **Voice-activated** health coaching with natural conversation
- **Speech-to-text** transcription (Whisper model)
- **On-device AI** responses (LFM2 language model)
- **Text-to-speech** playback with neural voices
- **Real-time** audio visualization and waveform animations

### 📊 Health Tracking
- **Daily metrics**: Steps, sleep, water, workouts
- **Health score** calculation (0-100 scale)
- **Animated dashboard** with live counters
- **Progress bars** and circular indicators
- **Weekly analytics** with Chart.js visualizations

### 🤖 AI-Powered Features
1. **Health Coach** - Personalized wellness advice
2. **Daily Summaries** - AI-generated health reports
3. **Workout Generator** - Custom exercise routines
4. **Mood Assistant** - Stress relief suggestions

### 🎯 Wellness Tools
- **Habit Tracker** with streak counting (🔥)
- **Mood selector** (Happy, Tired, Stressed, Motivated)
- **Quick activities** (meditation, breathing, walking)
- **Insights** and personalized tips

### 🎨 Modern UI
- **Glassmorphism** design with backdrop blur
- **Gradient themes** (Indigo + Teal)
- **Smooth animations** (Framer Motion)
- **Responsive** mobile-first layout
- **Dark theme** wellness aesthetic

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

**Note:** Models download automatically on first use (~425 MB total) and are cached in your browser.

---

## 📱 How to Use

### Navigation

| View | Purpose |
|------|---------|
| 🏠 **Home** | Hero section + dashboard overview |
| 💬 **AI Coach** | Voice/text chat with wellness AI |
| 📊 **Dashboard** | Detailed health metrics |
| 📝 **Tracker** | Input daily health data |
| 📈 **Analytics** | 7-day trend visualizations |
| 😊 **Mood** | Mood-based recommendations |
| ✅ **Habits** | Track daily habits with streaks |
| 💪 **Workout** | Generate custom workout routines |
| 📋 **Summary** | AI-powered daily insights |

### Voice Interaction

1. Click **"Start Voice Chat"** in AI Coach view
2. Grant microphone permission
3. Wait for blue glow (models loading)
4. Speak your question clearly
5. Watch AI transcribe, think, and respond
6. Hear voice response with waveform animation

**Example queries:**
- "Suggest a workout for today"
- "How can I improve my sleep?"
- "Give me hydration tips"
- "What healthy habits should I follow?"

---

## 🏗️ Architecture

### Tech Stack

**Frontend:**
- React 19 + TypeScript
- Vite (build tool)
- Framer Motion (animations)
- Chart.js (data visualization)

**AI Engine:**
- [@runanywhere/web](https://www.npmjs.com/package/@runanywhere/web) - Core SDK
- [@runanywhere/web-llamacpp](https://www.npmjs.com/package/@runanywhere/web-llamacpp) - LLM backend
- [@runanywhere/web-onnx](https://www.npmjs.com/package/@runanywhere/web-onnx) - Audio backend

### AI Models (All run in browser)

| Model | Size | Purpose |
|-------|------|---------|
| LFM2 350M | ~250 MB | Language generation |
| Whisper Tiny | ~105 MB | Speech-to-text |
| Piper TTS | ~65 MB | Text-to-speech |
| Silero VAD | ~5 MB | Voice detection |

**Total:** ~425 MB cached in browser OPFS

---

## 🔒 Privacy Commitment

✅ **100% on-device AI** - All processing happens in your browser  
✅ **Zero server calls** - No data leaves your device  
✅ **No API keys** - No external services required  
✅ **No tracking** - Your health data stays private  
✅ **Offline capable** - Works after models cached  

**How it works:**
- AI models compiled to WebAssembly
- Inference runs on your device's CPU/GPU
- Models stored in browser's sandboxed OPFS
- Health data stored in memory only (not persisted)

---

## 🛠️ Development

### Project Structure

```
src/
├── components/
│   ├── AuraFitTab.tsx        # Main app with navigation
│   ├── HeroSection.tsx       # Animated hero banner
│   ├── HealthDashboard.tsx   # Metrics cards
│   ├── HealthTracker.tsx     # Data input form
│   ├── DailySummary.tsx      # AI summary
│   ├── WeeklyAnalytics.tsx   # Charts
│   ├── MoodAssistant.tsx     # Mood suggestions
│   ├── HabitTracker.tsx      # Habit tracking
│   ├── WorkoutGenerator.tsx  # Workout AI
│   └── WaveformAnimation.tsx # Speaking animation
├── hooks/
│   └── useModelLoader.ts     # Model management
├── styles/
│   └── index.css            # Wellness theme
├── App.tsx                  # Root component
├── main.tsx                 # Entry point
└── runanywhere.ts           # SDK initialization
```

### Build & Deploy

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

**Deploy to Vercel:**
```bash
npm run build
npx vercel --prod
```

The included `vercel.json` sets required Cross-Origin-Isolation headers.

### Environment Requirements

- Node.js 18+
- Chrome 96+ or Edge 96+
- 4GB+ RAM recommended

---

## 📚 Documentation

**Comprehensive guides:**
- [Implementation Guide](./AURAFIT_IMPLEMENTATION.md) - Detailed component docs
- [RunAnywhere Docs](https://docs.runanywhere.ai) - SDK API reference

**Key concepts:**
- Voice Pipeline architecture
- Model coexistence
- Health score calculation
- Animation patterns

---

## 🤝 Contributing

AuraFit is built as a demonstration of RunAnywhere Web SDK capabilities. Feel free to:

- Fork and customize for your needs
- Submit issues for bugs
- Suggest new wellness features
- Share improvements

---

## 🙏 Credits

**Powered by:**
- [RunAnywhere](https://docs.runanywhere.ai) - On-device AI SDK
- [Chart.js](https://www.chartjs.org/) - Data visualization
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [React](https://react.dev/) - UI framework

**AI Models:**
- Liquid AI LFM2 350M
- OpenAI Whisper (via sherpa-onnx)
- Piper TTS (via sherpa-onnx)
- Silero VAD

---

## 📄 License

MIT License - See [LICENSE](LICENSE) file for details

---

## 🔗 Links

- **RunAnywhere SDK**: https://docs.runanywhere.ai
- **npm Package**: https://www.npmjs.com/package/@runanywhere/web
- **GitHub**: https://github.com/RunanywhereAI/runanywhere-sdks

---

## 🧑‍💻 Project built by

- **Aanchal Yadav (Team Leader)**: https://github.com/aanchalyadav1
- **Aditya Mahajan**: https://github.com/Aditya8369

---

**Transform your health journey with privacy-first AI** ✨

Built with ❤️ by **Team VisionCoders** on-device AI • No servers • No tracking • 100% private

