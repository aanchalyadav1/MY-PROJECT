# AuraFit Quick Start Guide

## 🎉 Welcome to AuraFit!

Your privacy-first AI wellness companion is ready to help you on your health journey.

---

## 🎯 First Steps

### 1. Launch the App

```bash
npm run dev
```

The app opens at `http://localhost:5173` (or next available port).

### 2. Explore the Home Screen

You'll see:
- ✨ **Hero Section** - Animated AuraFit branding
- 📊 **Health Dashboard** - 6 metric cards showing your current stats

### 3. Navigate the Features

Use the navigation bar to access 9 views:

```
🏠 Home → 💬 AI Coach → 📊 Dashboard → 📝 Tracker → 📈 Analytics → 
😊 Mood → ✅ Habits → 💪 Workout → 📋 Summary
```

---

## 💬 Using the AI Coach

### Voice Interaction

1. **Click** "💬 AI Coach" in navigation
2. **Click** the "Start Voice Chat" button
3. **Wait** for models to load (~425 MB first time only)
4. **Watch** the voice orb turn blue
5. **Speak** your question clearly (e.g., "Suggest a workout for today")
6. **See** your speech transcribed in real-time
7. **Wait** as AI generates response (purple glow)
8. **Hear** AI speak back to you (teal glow + waveform)

**Voice Orb Colors:**
- 🔵 Blue glow = Listening for your voice
- 🟣 Purple glow = Processing your request
- 🟢 Teal glow + waves = AI speaking

### Text Chat

Don't want to use voice? No problem!

1. Type your question in the text input box
2. Click "Send" or press Enter
3. AI responds in text instantly

### Quick Actions

Click any quick action button for instant queries:
- **Workout Ideas** - Get exercise suggestions
- **Sleep Tips** - Improve your sleep quality
- **Nutrition Advice** - Healthy eating habits

---

## 📝 Tracking Your Health

### Step 1: Input Your Data

1. **Click** "📝 Tracker" in navigation
2. **Fill in** your daily metrics:
   - Steps walked (goal: 10,000)
   - Sleep hours (optimal: 7-9)
   - Water intake in glasses (goal: 8)
   - Workout type (dropdown menu)
3. **Watch** your health score calculate automatically
4. **Click** "Save Health Data"

### Step 2: View Your Dashboard

1. **Click** "📊 Dashboard"
2. **See** your metrics displayed as beautiful cards:
   - Animated counters
   - Color-coded progress bars
   - Circular health score meter
   - Estimated calories burned

### Step 3: Check Weekly Trends

1. **Click** "📈 Analytics"
2. **View** 3 line charts showing 7-day trends:
   - Steps walked
   - Sleep hours
   - Water intake
3. **Read** weekly insights and averages

### Step 4: Get AI Insights

1. **Click** "📋 Summary"
2. **Click** "Generate Summary"
3. **Watch** AI analyze your health data
4. **Read** personalized recommendations and positive feedback

---

## 😊 Managing Your Mood

### Mood-Based Suggestions

1. **Click** "😊 Mood" in navigation
2. **Select** how you're feeling:
   - 😊 Happy
   - 😴 Tired
   - 😰 Stressed
   - 🔥 Motivated
3. **Wait** as AI generates personalized suggestions
4. **Try** quick activities like meditation or breathing exercises

**AI provides:**
- Breathing exercises (box breathing, 4-7-8 technique)
- Meditation practices
- Light physical activities
- Recovery tips

---

## ✅ Building Healthy Habits

### Tracking Daily Habits

1. **Click** "✅ Habits" in navigation
2. **See** 6 pre-configured habits:
   - 💧 Drink Water
   - 💪 Exercise
   - 😴 Sleep Early
   - 🧘 Meditate
   - 🥗 Healthy Meal
   - 🤸 Stretch
3. **Tap** any habit to mark it complete
4. **Watch** streak counter increase (🔥)
5. **Complete all** for celebration animation 🎉

**Stats displayed:**
- Today's completion (X/6)
- Total streak days (combined)
- Individual habit streaks

---

## 💪 Generating Custom Workouts

### AI Workout Creation

1. **Click** "💪 Workout" in navigation
2. **Configure** your workout:
   - **Type**: Full Body, Cardio, Strength, Yoga, HIIT, Core, Upper/Lower Body
   - **Duration**: 10, 15, 20, 30, 45, or 60 minutes
   - **Fitness Level**: Beginner, Intermediate, Advanced
3. **Click** "✨ Generate Workout"
4. **Wait** as AI creates your personalized routine
5. **Read** the structured workout:
   - Warm-up exercises
   - Main workout with reps
   - Cool-down stretches

### Quick Templates

Too busy to customize? Use templates:
- 🌅 **Morning Yoga** - 15 min gentle flow
- ⚡ **Quick HIIT** - 20 min high-intensity
- 💪 **Strength Build** - 30 min resistance
- 🤸 **Stretch & Flex** - 10 min mobility

Click any template to auto-configure and generate.

---

## 🎨 Visual Features

### Animations

**Framer Motion:**
- Hero icon continuously rotates and scales
- Dashboard cards scale on hover
- Habit checkmarks spring into view
- Mood cards bounce when clicked
- Smooth view transitions

**CSS Animations:**
- Voice orb glows and pulses
- Waveform bars oscillate during speech
- Progress bars fill smoothly
- Loading spinners rotate

### Glassmorphism

Cards use frosted glass effect:
- Semi-transparent backgrounds
- Backdrop blur (10px)
- Subtle borders
- Layered shadows

### Gradients

**Text gradients:**
- Hero title: Indigo → Purple
- Section headers: Indigo → Purple
- Active buttons: Gradient background

**Background gradients:**
- Hero section: 3-color wellness gradient
- Voice orb: Indigo → Purple
- Score cards: Context-based colors

---

## 🔍 Understanding Your Health Score

### Scoring Breakdown

**Total: 100 points**

| Category | Max Points | Calculation |
|----------|-----------|-------------|
| Steps | 30 pts | 10,000 steps = 30 pts (proportional) |
| Sleep | 30 pts | 7-9h = 30, 6-10h = 20, 5-11h = 10 |
| Water | 20 pts | 8 glasses = 20 pts (proportional) |
| Workout | 20 pts | Any workout = 20 pts |

### Score Interpretation

| Range | Category | Meaning |
|-------|----------|---------|
| 80-100 | 🌟 Excellent | Keep it up! |
| 60-79 | 😊 Good | On the right track |
| 40-59 | 😐 Fair | Room for improvement |
| 0-39 | 😟 Needs Work | Let's build better habits |

### Tips to Improve Score

**Low steps?**
- Take walking breaks every hour
- Park further from entrances
- Use stairs instead of elevators

**Poor sleep?**
- Set consistent bedtime
- Avoid screens 1 hour before bed
- Create a relaxing bedtime routine

**Low hydration?**
- Drink water first thing in morning
- Carry water bottle throughout day
- Set hourly reminders

**No workout?**
- Start with 10-minute walks
- Try the Workout Generator for ideas
- Use Habit Tracker to build consistency

---

## 🎙️ Voice Feature Tips

### For Best Results

✅ **Speak clearly** and at normal volume  
✅ **Wait for blue glow** before speaking  
✅ **Speak for 1-2+ seconds** (VAD needs speech length)  
✅ **Avoid background noise** when possible  
✅ **Give AI time** to process (3-5 seconds typical)  

### Troubleshooting Voice

**No transcription?**
- Check microphone permission in browser
- Verify audio level indicator shows input
- Speak longer (minimum ~1 second)
- Try text input instead

**AI not responding?**
- Wait for all 4 models to load
- Check browser console for errors
- Ensure stable internet for model downloads

**No audio output?**
- Check browser audio not muted
- Verify TTS model loaded (check model banner)
- Try refreshing page

---

## 💡 Pro Tips

### Maximize Your Experience

1. **Use voice for natural conversations** - More engaging than typing
2. **Track daily in Tracker** - Consistent data = better insights
3. **Check Analytics weekly** - Spot trends in your habits
4. **Set mood daily** - Get contextual wellness tips
5. **Use Habit Tracker** - Build streaks for motivation
6. **Generate workouts** - Never run out of exercise ideas
7. **Read daily summaries** - AI spots patterns you might miss

### Privacy Reminders

- 🔒 All AI runs in your browser
- 🚫 No data sent to servers
- 💾 Models cached locally after first download
- 🔄 Works offline after initial setup
- 🗑️ Clear browser data to remove models

### Performance Notes

- First generation slower (model warmup)
- WebGPU faster than CPU mode (check badge)
- Limit browser tabs for more RAM
- Close unused tabs during voice chat

---

## ❓ FAQ

**Q: How much space do models take?**  
A: ~425 MB total, cached in browser's OPFS

**Q: Do I need internet after first use?**  
A: No, works fully offline after models downloaded

**Q: Is my health data stored?**  
A: Currently in memory only. Refreshing clears data.

**Q: Can I use different AI models?**  
A: Yes! Edit `src/runanywhere.ts` to add custom models

**Q: Does voice work on mobile?**  
A: Yes, on Chrome/Edge mobile with microphone permission

**Q: How accurate is the health advice?**  
A: AI provides general wellness guidance. Always consult healthcare professionals for medical concerns.

**Q: Can I export my data?**  
A: Not yet - planned for future release

**Q: Why are models so large?**  
A: Neural networks require significant parameters. We use smallest practical models for browser use.

---

## 🚧 Known Limitations

- Health data not persisted (refreshing clears it)
- Analytics shows mock data (needs multi-day storage)
- Voice transcription accuracy depends on audio quality
- First model download requires stable internet
- Requires modern browser (Chrome 96+)

---

## 🛣️ Roadmap

### Coming Soon
- [ ] LocalStorage persistence for health data
- [ ] Real weekly analytics from stored data
- [ ] Calendar view for historical tracking
- [ ] Goals and achievements system
- [ ] Export health data (CSV/JSON)
- [ ] Dark/light theme toggle
- [ ] More workout templates
- [ ] Nutrition meal planner
- [ ] Water intake reminders

---

## 🆘 Need Help?

**Issue Tracking:**
- Check browser console (F12) for errors
- Review [Implementation Guide](./AURAFIT_IMPLEMENTATION.md)
- Visit [RunAnywhere Docs](https://docs.runanywhere.ai)
- Open issue on [GitHub](https://github.com/RunanywhereAI/runanywhere-sdks/issues)

**Common Solutions:**
- Clear browser cache and reload
- Check internet connection for downloads
- Grant microphone permissions
- Use Chrome/Edge latest version
- Ensure 4GB+ RAM available

---

**Ready to transform your wellness journey?** 

Start exploring AuraFit now! 🚀✨

---

*Built with RunAnywhere Web SDK - On-device AI for the browser*
