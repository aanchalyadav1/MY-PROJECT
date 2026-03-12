# AuraFit - AI Wellness Assistant Implementation Guide

## Overview

AuraFit is a **privacy-first AI health and wellness assistant** that runs entirely in the browser using the RunAnywhere Web SDK. All AI processing happens on-device with no data sent to external servers.

**Official Documentation:** https://docs.runanywhere.ai/web/introduction

**Live App:** Running on `http://localhost:5175/`

---

## ✨ Features Implemented

### 1. Voice Interaction System ✅
- **VAD (Voice Activity Detection)**: Automatically detects when user starts/stops speaking
- **STT (Speech-to-Text)**: Real transcription using VoicePipeline
- **On-device LLM**: Generates personalized health advice
- **TTS (Text-to-Speech)**: AI speaks responses with audio playback
- **Real-time audio level visualization** with animated voice orb
- **Waveform animation** during speech synthesis
- **Microphone glow effects** with state-based colors

### 2. AI Health Coach ✅
Conversational wellness assistant supporting:
- Workout suggestions
- Hydration reminders
- Sleep improvement tips
- Nutrition guidance
- **Dual input**: Voice AND text
- **Quick action buttons** for common queries
- **Conversation history** tracking

### 3. Hero Section ✅
- **Animated AI assistant icon** with continuous motion (Framer Motion)
- **Gradient branding** with "AuraFit" title
- **Tagline**: "Your Private AI Wellness Companion"
- **Feature badges**: 100% Private, On-Device AI, Voice-Enabled
- **Glassmorphism** design

### 4. Health Dashboard ✅
Interactive metric cards with:
- 🚶 **Steps walked** - animated counter, progress bar
- 😴 **Sleep hours** - color-coded based on optimal range
- 💧 **Water intake** - hydration tracking
- 💪 **Workout activity** - activity status
- 🔥 **Calories burned** - estimated from steps + workout
- ⭐ **Health score** - circular progress meter
- **Hover animations** and smooth transitions
- **Auto-animating counters** on data change

### 5. Health Score System ✅
Calculates daily health score (0-100):
- **Steps**: 10,000 = 30 points max
- **Sleep**: 7-9h = 30 pts, 6-10h = 20 pts, 5-11h = 10 pts
- **Water**: 8 glasses = 20 points max
- **Workout**: Any activity = 20 points

Categories:
- 80-100: Excellent 🌟
- 60-79: Good 😊
- 40-59: Fair 😐
- 0-39: Needs Improvement 😟

### 6. Weekly Analytics ✅
- **Chart.js line graphs** for 7-day trends
- Separate visualizations for:
  - Steps (Indigo gradient)
  - Sleep (Purple gradient)
  - Hydration (Teal gradient)
- **Average calculations** displayed on each chart
- **Weekly insights** with key highlights
- **Glassmorphism card** styling

### 7. Mood & Stress Assistant ✅
- **4 mood selections**: Happy 😊, Tired 😴, Stressed 😰, Motivated 🔥
- **AI-powered suggestions** for:
  - Breathing exercises (box breathing, 4-7-8 technique)
  - Meditation and mindfulness
  - Light physical activities
  - Stress relief techniques
- **Quick activity cards**:
  - 5-Min Meditation
  - Box Breathing
  - Short Walk
  - Calming Music
- **Animated mood selection** with Framer Motion

### 8. Habit Tracker ✅
Track 6 healthy habits:
- 💧 Drink Water
- 💪 Exercise
- 😴 Sleep Early
- 🧘 Meditate
- 🥗 Healthy Meal
- 🤸 Stretch

Features:
- **Individual streak counting** (🔥 X days)
- **Total streak days** display
- **Visual completion indicators** with checkmarks
- **Celebration animation** when all habits completed (🎉)
- **Tap to toggle** habit completion
- **Color-coded borders** for completed habits

### 9. AI Workout Generator ✅
Generate custom workouts with:

**Parameters:**
- **Workout type**: Full Body, Cardio, Strength, Yoga, HIIT, Core, Upper/Lower Body
- **Duration**: 10, 15, 20, 30, 45, or 60 minutes
- **Fitness level**: Beginner, Intermediate, Advanced

**Output Structure:**
- Warm-up exercises (2-3)
- Main workout routine (4-5 exercises with reps)
- Cool-down stretches (2-3)

**Quick Templates:**
- 🌅 Morning Yoga (15 min)
- ⚡ Quick HIIT (20 min)
- 💪 Strength Build (30 min)
- 🤸 Stretch & Flex (10 min)

### 10. Daily Wellness Summary ✅
- **AI-generated** personalized insights
- Analyzes all health metrics
- Provides **2 specific improvements**
- Shows **positive reinforcement**
- Displays **generation metrics** (tokens, speed)
- **Privacy information** about on-device AI
- **Today's highlights** with colored insight cards

### 11. Modern UI Design ✅
**Design Theme:**
- **Primary**: Indigo/Blue (#6366f1)
- **Accent**: Teal/Green (#14b8a6)
- **Background**: Dark wellness theme (#0F172A)
- **Fonts**: Inter (body), Poppins (headings)

**Visual Effects:**
- ✨ **Glassmorphism** with backdrop blur
- 🌈 **Gradient backgrounds** and text
- 🎨 **Smooth animations** via Framer Motion
- 🔵 **Rounded components** (12px radius)
- 💫 **Hover effects** with scale and shadow
- 🎭 **State-based colors** for voice orb
- 📱 **Fully responsive** mobile design

---

## 📂 File Structure

```
src/
├── components/
│   ├── AuraFitTab.tsx         # Main component with 9-view navigation
│   ├── HeroSection.tsx        # NEW: Animated hero banner
│   ├── HealthDashboard.tsx    # NEW: Metrics dashboard with counters
│   ├── HealthTracker.tsx      # Health data input form (enhanced)
│   ├── DailySummary.tsx       # AI wellness summary
│   ├── WeeklyAnalytics.tsx    # NEW: Chart.js visualizations
│   ├── MoodAssistant.tsx      # NEW: Mood-based AI suggestions
│   ├── HabitTracker.tsx       # NEW: Habit tracking (was health metrics file)
│   ├── WorkoutGenerator.tsx   # NEW: AI workout creation
│   ├── WaveformAnimation.tsx  # NEW: Speaking animation
│   ├── ChatTab.tsx            # (existing) LLM chat
│   ├── VoiceTab.tsx           # (existing) Voice pipeline demo
│   ├── VisionTab.tsx          # (existing) VLM demo
│   ├── ToolsTab.tsx           # (existing) Tool calling demo
│   └── ModelBanner.tsx        # (existing) Model loading UI
├── hooks/
│   └── useModelLoader.ts      # (existing) Model management
├── styles/
│   └── index.css              # ENHANCED: Full wellness theme
├── App.tsx                    # UPDATED: AuraFit branding
├── main.tsx                   # (existing) React entry
└── runanywhere.ts             # (existing) SDK initialization
```

---

## 🎯 Component Details

### AuraFitTab.tsx (Updated)

**9 views with navigation:**
1. 🏠 Home - Hero + Dashboard
2. 💬 AI Coach - Voice/text chat
3. 📊 Dashboard - Metrics cards
4. 📝 Tracker - Input form
5. 📈 Analytics - Charts
6. 😊 Mood - Mood assistant
7. ✅ Habits - Habit tracker
8. 💪 Workout - Generator
9. 📋 Summary - Daily insights

**Voice Pipeline Integration:**
```typescript
const pipeline = new VoicePipeline();

await pipeline.processTurn(audioData, options, {
  onTranscription: (text) => { /* Update UI */ },
  onResponseToken: (token, full) => { /* Stream response */ },
  onSynthesisComplete: async (audio, rate) => {
    const player = new AudioPlayback({ sampleRate: rate });
    await player.play(audio, rate);
  },
});
```

### HeroSection.tsx (New)

**Features:**
- Animated icon using Framer Motion
- Gradient text title
- Privacy feature badges
- Radial gradient overlay effects

### HealthDashboard.tsx (New)

**6 metric cards:**
- Steps, Sleep, Water, Workout, Calories, Health Score
- **Animated counters** that count up on render
- **Progress bars** with gradient fills
- **Circular progress** for health score
- **Hover animations** with Framer Motion

### WeeklyAnalytics.tsx (New)

**Chart.js Integration:**
- 3 line charts (steps, sleep, hydration)
- 7-day mock data (in production, use stored data)
- Dark theme configuration
- Average calculations
- Weekly insights list

**Chart.js Setup:**
```typescript
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler);
```

### MoodAssistant.tsx (New)

**4 mood cards:**
- Happy (Green) - Positive reinforcement
- Tired (Indigo) - Rest and recovery
- Stressed (Orange) - Stress relief
- Motivated (Red) - High-energy activities

**AI Suggestions:**
- Uses LLM to generate personalized activities
- Streaming text generation
- Quick activity shortcuts

### HabitTracker.tsx (New)

**Renamed from health metrics tracking**

**6 pre-configured habits:**
- Each with icon, name, streak count
- Tap to mark complete
- Streak increments on completion
- Visual checkmark animation
- Celebration when all habits done

### WorkoutGenerator.tsx (New)

**Customization Options:**
- Workout type dropdown (8 options)
- Duration selector (6 options)
- Fitness level dropdown

**Template Shortcuts:**
- Pre-configured common workouts
- One-click generation

**AI Generation:**
- Structured prompt with specific requirements
- 400 token max for detailed routines
- Clear sections (warmup, main, cooldown)

### WaveformAnimation.tsx (New)

**5-bar waveform:**
- Animated using Framer Motion
- Staggered delays for wave effect
- Displays when voice orb is in 'speaking' state

---

## 🎨 Styling Updates

### Color Palette

```css
--primary: #6366f1;        /* Indigo */
--primary-hover: #4f46e5;
--accent: #14b8a6;         /* Teal */
--accent-hover: #0d9488;
--green: #22C55E;
--red: #EF4444;

--gradient-primary: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
--gradient-accent: linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%);
--gradient-wellness: linear-gradient(135deg, #6366f1 0%, #14b8a6 50%, #8b5cf6 100%);
```

### Typography

```css
body { font-family: 'Inter', sans-serif; }
h1, h2, h3, h4 { font-family: 'Poppins', sans-serif; }
```

### New CSS Classes Added

**Hero Section:**
- `.hero-section` - Full hero container with gradient
- `.hero-icon` - Large animated icon
- `.hero-title` - 48px gradient title
- `.hero-tagline` - Subtitle text
- `.hero-features` / `.hero-badge` - Feature badges

**Dashboard:**
- `.health-dashboard` / `.dashboard-cards` - Card grid
- `.dashboard-card` - Individual metric card
- `.card-icon` / `.card-content` / `.card-value` - Card elements
- `.metric-progress-bar` / `.metric-progress-fill` - Progress indicators
- `.circular-progress` / `.progress-ring` - SVG circular progress

**Analytics:**
- `.weekly-analytics` / `.analytics-grid` - Charts layout
- `.analytics-card` - Chart container
- `.chart-container` - 200px height wrapper
- `.analytics-insights` - Insights section

**Mood:**
- `.mood-assistant` / `.mood-grid` - Layout
- `.mood-card` - Mood selection card
- `.mood-selected` - Active mood state
- `.mood-suggestions` - AI suggestion display
- `.quick-activities` / `.activities-grid` - Activity shortcuts

**Habits:**
- `.habit-tracker-view` / `.habits-grid` - Layout
- `.habit-card` - Individual habit card
- `.habit-completed` - Completed state
- `.habit-streak` - Streak display
- `.check-icon` / `.check-empty` - Completion indicator
- `.habit-celebration` - Success message

**Workout:**
- `.workout-generator` / `.workout-config` - Form layout
- `.duration-selector` / `.duration-btn` - Duration picker
- `.workout-result` - Generated workout display
- `.workout-templates` / `.templates-grid` - Quick templates

**Waveform:**
- `.waveform-container` / `.waveform-bar` - Speaking animation

**Enhanced Voice Orb:**
- Multiple animation states (listening, processing, speaking)
- Gradient fills
- State-based glow effects
- Scale animations based on audio level

### Animations

**Framer Motion:**
- Hero icon rotation and scale
- Dashboard card hover effects
- Habit completion checkmarks
- Mood card interactions
- Template card hover states
- View transitions

**CSS Animations:**
- Voice orb glow pulse
- Speaking pulse animation
- Spinner rotations
- Waveform bars

---

## 🗂️ Navigation Structure

### 9 Views Available:

| View | Icon | Description |
|------|------|-------------|
| **Home** | 🏠 | Hero section + health dashboard overview |
| **AI Coach** | 💬 | Voice and text chat with wellness AI |
| **Dashboard** | 📊 | Detailed health metrics with animations |
| **Tracker** | 📝 | Input daily health data (steps, sleep, water, workout) |
| **Analytics** | 📈 | Weekly trends with Chart.js visualizations |
| **Mood** | 😊 | Mood-based AI wellness suggestions |
| **Habits** | ✅ | Daily habit tracking with streak counters |
| **Workout** | 💪 | AI-powered workout routine generation |
| **Summary** | 📋 | AI-generated daily wellness report |

---

## 🚀 Getting Started

### Installation

```bash
npm install
npm run dev
```

Open `http://localhost:5173` (or next available port)

### First Time Setup

1. **Home page loads** - See hero section and dashboard
2. **Models download automatically** on first feature use
3. **Models cache in OPFS** - No re-download needed
4. **Grant microphone permission** for voice features

### Using Voice Features

1. Navigate to **AI Coach** view
2. Click **"Start Voice Chat"**
3. Grant microphone permission if prompted
4. Wait for all 4 models to load (VAD, STT, LLM, TTS)
5. Watch for blue glow - you're ready to speak
6. Speak clearly for 1-2+ seconds
7. Voice orb shows:
   - **Blue glow**: Listening
   - **Purple glow**: Processing
   - **Teal glow + waveform**: Speaking response

### Using Health Tracking

1. Navigate to **Tracker** view
2. Input your daily metrics:
   - Steps walked
   - Sleep hours
   - Water intake (glasses)
   - Workout type
3. Watch health score calculate in real-time
4. Click **"Save Health Data"**
5. Navigate to **Summary** to get AI insights

### Generating Workouts

1. Navigate to **Workout** view
2. Select workout type, duration, fitness level
3. Click **"Generate Workout"**
4. AI creates structured routine with:
   - Warm-up
   - Main exercises
   - Cool-down

Or use quick templates for instant generation.

---

## 🔧 Technical Implementation

### Voice Pipeline Flow

```
User speaks
    ↓
VAD detects speech end
    ↓
VoicePipeline.processTurn(audio)
    ↓
STT transcribes → onTranscription()
    ↓
LLM generates → onResponseToken() (streaming)
    ↓
TTS synthesizes → onSynthesisComplete()
    ↓
AudioPlayback plays audio
```

### Model Loading Strategy

**All models use `coexist: true`** to stay in memory simultaneously:

```typescript
const ensureModels = async () => {
  await vadLoader.ensure();   // 5 MB
  await sttLoader.ensure();   // 105 MB
  await llmLoader.ensure();   // 250 MB
  await ttsLoader.ensure();   // 65 MB
  // Total: ~425 MB in memory
};
```

### Health Score Algorithm

```typescript
const calculateHealthScore = (data: HealthData): number => {
  let score = 0;
  
  // Steps: 10,000 = 30 points
  score += Math.min((data.steps / 10000) * 30, 30);
  
  // Sleep: Optimal range = 30 points
  if (data.sleepHours >= 7 && data.sleepHours <= 9) score += 30;
  else if (data.sleepHours >= 6 && data.sleepHours <= 10) score += 20;
  else if (data.sleepHours >= 5 && data.sleepHours <= 11) score += 10;
  
  // Water: 8 glasses = 20 points
  score += Math.min((data.waterIntake / 8) * 20, 20);
  
  // Workout: Any = 20 points
  score += data.workoutType ? 20 : 0;
  
  return Math.round(score);
};
```

### Animated Counters

```typescript
// Animate from 0 to target value over 1 second
useEffect(() => {
  const duration = 1000;
  const steps = 30;
  const stepInterval = duration / steps;
  
  let currentStep = 0;
  const interval = setInterval(() => {
    currentStep++;
    const progress = currentStep / steps;
    setAnimatedValue(Math.round(targetValue * progress));
    
    if (currentStep >= steps) clearInterval(interval);
  }, stepInterval);
  
  return () => clearInterval(interval);
}, [targetValue]);
```

---

## 📦 Dependencies

### Core (Existing)
- `@runanywhere/web` - Core SDK
- `@runanywhere/web-llamacpp` - LLM/VLM backend
- `@runanywhere/web-onnx` - STT/TTS/VAD backend
- `react` 19.0.0 - UI framework
- `react-dom` 19.0.0

### New Additions
- `chart.js` - Data visualization library
- `react-chartjs-2` - React wrapper for Chart.js
- `framer-motion` - Animation library

### Development
- `typescript` 5.6.0
- `vite` 6.0.0
- `@vitejs/plugin-react` 4.3.0

---

## 🌐 RunAnywhere SDK Usage

### Models Required (All in `src/runanywhere.ts`)

| Model | ID | Size | Purpose |
|-------|-----|------|---------|
| LLM | `lfm2-350m-q4_k_m` | ~250 MB | Text generation |
| STT | `sherpa-onnx-whisper-tiny.en` | ~105 MB | Speech-to-text |
| TTS | `vits-piper-en_US-lessac-medium` | ~65 MB | Text-to-speech |
| VAD | `silero-vad-v5` | ~5 MB | Voice detection |

### Key SDK APIs Used

**Voice Pipeline:**
```typescript
import { VoicePipeline } from '@runanywhere/web';
```

**Audio Capture & Playback:**
```typescript
import { AudioCapture, AudioPlayback } from '@runanywhere/web-onnx';
```

**VAD:**
```typescript
import { VAD, SpeechActivity } from '@runanywhere/web-onnx';
```

**Text Generation:**
```typescript
import { TextGeneration } from '@runanywhere/web-llamacpp';
```

**Model Management:**
```typescript
import { ModelManager, ModelCategory } from '@runanywhere/web';
```

---

## 🎯 Key Features Explained

### Voice Interaction

**Flow:**
1. User clicks "Start Voice Chat"
2. System loads 4 models (if not already loaded)
3. Microphone activates, feeds to VAD
4. VAD detects speech segment
5. VoicePipeline processes:
   - STT transcribes audio → text
   - LLM generates response (streaming)
   - TTS synthesizes audio
   - AudioPlayback plays response
6. User hears AI speaking
7. Returns to listening state

**UI States:**
- `idle` - Ready to start
- `loading-models` - Downloading/loading models
- `listening` - Blue glow, listening for speech
- `processing` - Purple glow, transcribing + generating
- `speaking` - Teal glow + waveform animation

### Health Score

**Real-time calculation:**
- Updates as user types in Tracker
- Shows in multiple views (Dashboard, Summary)
- Color-coded categories
- Breakdown shows points per category

### AI Generation

**Multiple AI features:**
1. **Voice responses** - Conversational health advice
2. **Daily summaries** - Comprehensive health analysis
3. **Mood suggestions** - Context-aware wellness tips
4. **Workout routines** - Structured exercise plans

All use streaming for real-time feedback.

---

## 🎨 Design System

### Glassmorphism Effect

```css
background: rgba(30, 41, 59, 0.7);
backdrop-filter: blur(10px);
border: 1px solid rgba(255, 255, 255, 0.1);
box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
```

### Gradient Text

```css
background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
background-clip: text;
```

### Button Styling

```css
.btn-primary {
  background: var(--gradient-primary);
  border-color: transparent;
  color: white;
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(99, 102, 241, 0.4);
}
```

### Responsive Breakpoints

```css
@media (max-width: 500px) {
  /* Stacked layouts */
  /* 2-column grids */
  /* Wrapped navigation */
  /* Full-width buttons */
}
```

---

## 💾 Data Storage

**Current Implementation:**
- Health data stored in **component state** (temporary)
- Models stored in **OPFS** (persistent browser storage)
- No external APIs or servers

**Future Enhancement:**
- Add localStorage/IndexedDB for persistent health data
- Export/import functionality
- Multi-day history tracking

---

## 🔒 Privacy & Security

**100% On-Device Processing:**
- ✅ All AI runs in browser via WebAssembly
- ✅ No data sent to external servers
- ✅ No API keys required
- ✅ Models cached locally in OPFS
- ✅ Health data not persisted (stays in memory)

**RunAnywhere Guarantees:**
- Zero network calls after model download
- Sandboxed browser environment
- Cross-origin isolation for security
- WebGPU acceleration when available

---

## 🌐 Browser Requirements

| Component | Requirement |
|-----------|-------------|
| Browser | Chrome 96+, Edge 96+ (Chrome 120+ recommended) |
| WebAssembly | Required |
| SharedArrayBuffer | Required for multi-threading |
| OPFS | Required for model storage |
| RAM | 4GB+ recommended for all models |
| Microphone | Required for voice features |

**Note:** COOP/COEP headers configured in `vite.config.ts`

---

## 🐛 Troubleshooting

### Models Not Loading
- Check browser console for errors
- Ensure stable internet for initial download (~425 MB total)
- Models cache after first download
- Try clearing browser data and reload

### Voice Features Not Working
1. **Grant microphone permission** in browser
2. **Verify all 4 models loaded** in console:
   ```javascript
   ModelManager.getLoadedModel(ModelCategory.Audio)          // VAD
   ModelManager.getLoadedModel(ModelCategory.SpeechRecognition)  // STT
   ModelManager.getLoadedModel(ModelCategory.Language)       // LLM
   ModelManager.getLoadedModel(ModelCategory.SpeechSynthesis)    // TTS
   ```
3. **Check audio level indicator** shows input
4. **Speak clearly** for at least 1-2 seconds
5. **Wait for blue glow** before speaking

### Voice Produces No Transcription
- **Missing STT model** - VAD alone cannot transcribe
- VAD (5 MB) detects speech boundaries
- STT (105 MB) performs transcription
- Need **both models** for voice features

### Slow Performance
- **WebGPU is faster** than CPU mode (check badge in header)
- Smaller models generate faster
- First generation has higher latency (warmup)
- Limit `maxTokens` for faster responses

### Chart Not Displaying
- Ensure `chart.js` and `react-chartjs-2` installed
- Check Chart.js components registered
- Verify canvas element renders

### Animations Not Smooth
- Check Framer Motion imported correctly
- Verify browser supports CSS transforms
- Reduce animation complexity on lower-end devices

---

## 🚀 Future Enhancements

### Data Persistence
- [ ] Save health data to localStorage
- [ ] Multi-day history with calendar view
- [ ] Weekly/monthly goal tracking
- [ ] Export data as CSV/JSON

### Advanced Analytics
- [ ] BMI calculator
- [ ] Body weight tracking
- [ ] Heart rate integration
- [ ] Monthly progress reports

### Social Features
- [ ] Share achievements
- [ ] Challenge friends
- [ ] Community leaderboards

### Content Expansion
- [ ] Pre-built workout library (50+ workouts)
- [ ] Nutrition meal plans
- [ ] Recipe suggestions
- [ ] Guided meditation audio

### AI Enhancements
- [ ] Larger language models (LFM2 1.2B)
- [ ] Vision-based progress tracking (VLM)
- [ ] Personalized AI training plans
- [ ] Natural conversation context

### UX Improvements
- [ ] Push notifications for reminders
- [ ] Dark/light theme toggle
- [ ] Customizable dashboard widgets
- [ ] Sound effects for interactions
- [ ] Achievement badges

---

## 📖 Code Examples

### Using Voice Pipeline

```typescript
const pipeline = new VoicePipeline();

const result = await pipeline.processTurn(
  audioFloat32Array,
  {
    maxTokens: 150,
    temperature: 0.7,
    systemPrompt: 'You are AuraFit...',
  },
  {
    onTranscription: (text) => console.log('User:', text),
    onResponseToken: (token, full) => console.log('AI:', full),
    onSynthesisComplete: async (audio, sampleRate) => {
      const player = new AudioPlayback({ sampleRate });
      await player.play(audio, sampleRate);
      player.dispose();
    },
  }
);
```

### Generating AI Content

```typescript
const { stream } = await TextGeneration.generateStream(prompt, {
  maxTokens: 300,
  temperature: 0.7,
  systemPrompt: 'You are AuraFit...',
});

let fullResponse = '';
for await (const token of stream) {
  fullResponse += token;
  setContent(fullResponse); // Real-time updates
}
```

### Creating Charts

```typescript
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, /* ... */ } from 'chart.js';

ChartJS.register(/* components */);

const data = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [{
    data: [6200, 8100, 7500, 9200, 10500, 8800, 7300],
    borderColor: '#6366f1',
    fill: true,
  }],
};

<Line data={data} options={chartOptions} />
```

### Animating Components

```typescript
import { motion } from 'framer-motion';

<motion.div
  whileHover={{ scale: 1.03 }}
  whileTap={{ scale: 0.97 }}
  animate={{ opacity: [0, 1] }}
  transition={{ duration: 0.3 }}
>
  {content}
</motion.div>
```

---

## 📚 References

### RunAnywhere Documentation
- **Introduction**: https://docs.runanywhere.ai/web/introduction
- **Installation**: https://docs.runanywhere.ai/web/installation
- **Voice Pipeline**: https://docs.runanywhere.ai/web/voice-agent
- **LLM Generate**: https://docs.runanywhere.ai/web/llm/generate
- **STT Transcribe**: https://docs.runanywhere.ai/web/stt/transcribe
- **TTS Synthesize**: https://docs.runanywhere.ai/web/tts/synthesize
- **VAD**: https://docs.runanywhere.ai/web/vad
- **Quick Start**: https://docs.runanywhere.ai/web/quick-start

### External Libraries
- **Chart.js**: https://www.chartjs.org/docs/latest/
- **Framer Motion**: https://www.framer.com/motion/
- **React**: https://react.dev/

### GitHub Repository
- **RunAnywhere SDKs**: https://github.com/RunanywhereAI/runanywhere-sdks

---

## 📝 Testing Checklist

- [x] AuraFit tab appears in navigation
- [x] Hero section displays with animation
- [x] Health dashboard shows all 6 metric cards
- [x] Voice interaction system initializes
- [x] VoicePipeline with real STT transcription
- [x] TTS audio playback works
- [x] Health tracker accepts input and calculates score
- [x] Weekly analytics displays 3 charts
- [x] Mood assistant generates AI suggestions
- [x] Habit tracker toggles and counts streaks
- [x] Workout generator creates routines
- [x] Daily summary generates with LLM
- [x] Glassmorphism and gradients applied
- [x] Animations smooth and performant
- [x] Responsive design on mobile
- [x] Build succeeds without errors

---

## 🎓 Learning Resources

### Understanding the Voice Pipeline

The Voice Pipeline requires **4 models working together**:

1. **VAD** - Detects WHEN you're speaking (speech boundaries)
2. **STT** - Transcribes WHAT you're saying (audio → text)
3. **LLM** - Generates AI response (text → text)
4. **TTS** - Speaks response aloud (text → audio)

**Common Mistake:** VAD is NOT STT. VAD only detects speech activity, it cannot transcribe words. You need both VAD (to segment audio) and STT (to transcribe segments).

### Why `coexist: true`?

Without `coexist: true`, loading a new model unloads the previous one. The voice pipeline needs all 4 models in memory simultaneously, so all must be loaded with `coexist: true`.

### Streaming vs. Non-Streaming

**Streaming** shows tokens as they're generated:
```typescript
const { stream } = await TextGeneration.generateStream(prompt, options);
for await (const token of stream) {
  accumulated += token;
  setResponse(accumulated); // Updates UI in real-time
}
```

**Non-streaming** waits for complete response:
```typescript
const result = await TextGeneration.generate(prompt, options);
setResponse(result.text); // Single update after completion
```

AuraFit uses **streaming** everywhere for better UX.

---

## 🎯 Development Guidelines

### Adding New Features

1. **Create component** in `src/components/`
2. **Import in AuraFitTab** and add to view navigation
3. **Add styles** to `src/styles/index.css`
4. **Use TypeScript** types for props
5. **Add documentation** in this file

### Best Practices

- ✅ Always use `coexist: true` for multi-model loading
- ✅ Check model loaded before using with `ModelManager.getLoadedModel()`
- ✅ Use streaming for better perceived performance
- ✅ Show loading states for async operations
- ✅ Handle errors gracefully with user-friendly messages
- ✅ Use Framer Motion for complex animations
- ✅ Keep CSS organized by component
- ✅ Test on both desktop and mobile

### Performance Tips

- Limit `maxTokens` to reduce generation time
- Use smaller models when possible
- Implement lazy loading for heavy components
- Debounce frequent calculations
- Use `React.memo` for expensive components
- Optimize animation frame rates

---

## 🆘 Support

For issues or questions:

1. **RunAnywhere Issues**: https://github.com/RunanywhereAI/runanywhere-sdks/issues
2. **Documentation**: https://docs.runanywhere.ai
3. **Example Apps**: Check GitHub repo examples folder

---

## 📄 License

MIT License - Feel free to use AuraFit as a template for your own projects!

---

**Built with ❤️ using RunAnywhere Web SDK**

*AuraFit - Transform your health journey with privacy-first AI*
