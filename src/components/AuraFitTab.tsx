/**
 * AuraFit - Voice-Enabled AI Wellness Assistant
 * 
 * Privacy-first health and fitness assistant running fully in the browser
 * using RunAnywhere Web SDK for on-device AI processing.
 * 
 * Features:
 * - Voice interaction with VAD (Voice Activity Detection)
 * - STT (Speech-to-Text) for user input
 * - On-device LLM for personalized health advice
 * - TTS (Text-to-Speech) for voice responses
 * - Health tracking dashboard with score calculation
 * - Daily wellness summary generation
 * 
 * Official RunAnywhere Documentation:
 * https://docs.runanywhere.ai/web/introduction
 */

import { useState, useRef, useCallback, useEffect } from 'react';
import { 
  ModelCategory, 
  ModelManager, 
  AudioCapture, 
  AudioPlayback, 
  SpeechActivity,
  VoicePipeline
} from '@runanywhere/web';
import { VAD } from '@runanywhere/web-onnx';
import { TextGeneration } from '@runanywhere/web-llamacpp';
import { useModelLoader } from '../hooks/useModelLoader';
import { ModelBanner } from './ModelBanner';
import { HealthTracker } from './HealthTracker';
import { DailySummary } from './DailySummary';
import { HeroSection } from './HeroSection';
import { HealthDashboard } from './HealthDashboard';
import { WeeklyAnalytics } from './WeeklyAnalytics';
import { MoodAssistant } from './MoodAssistant';
import { HabitTracker as HabitTrackerView } from './HabitTracker';
import { WorkoutGenerator } from './WorkoutGenerator';
import { WaveformAnimation } from './WaveformAnimation';

// Voice interaction states
type VoiceState = 'idle' | 'loading-models' | 'listening' | 'processing' | 'speaking';

// Health data interface
export interface HealthData {
  steps: number;
  sleepHours: number;
  waterIntake: number; // in glasses
  workoutType: string;
  date: string;
}

export function AuraFitTab() {
  // Model loaders for all required models
  const llmLoader = useModelLoader(ModelCategory.Language, true);
  const sttLoader = useModelLoader(ModelCategory.SpeechRecognition, true);
  const ttsLoader = useModelLoader(ModelCategory.SpeechSynthesis, true);
  const vadLoader = useModelLoader(ModelCategory.Audio, true);

  // Voice interaction state
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [audioLevel, setAudioLevel] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // Health tracking state
  const [healthData, setHealthData] = useState<HealthData>({
    steps: 0,
    sleepHours: 0,
    waterIntake: 0,
    workoutType: '',
    date: new Date().toISOString().split('T')[0],
  });

  // View state (multiple views available)
  const [activeView, setActiveView] = useState<'home' | 'chat' | 'tracker' | 'summary' | 'dashboard' | 'analytics' | 'mood' | 'habits' | 'workout'>('home');

  // Conversation history for context
  const [conversationHistory, setConversationHistory] = useState<Array<{role: 'user' | 'assistant', content: string}>>([]);

  // References for audio capture, VAD, and voice pipeline
  const micRef = useRef<AudioCapture | null>(null);
  const vadUnsub = useRef<(() => void) | null>(null);
  const pipelineRef = useRef<VoicePipeline | null>(null);
  const isProcessingRef = useRef(false);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      micRef.current?.stop();
      vadUnsub.current?.();
    };
  }, []);

  /**
   * Ensure all 4 models are loaded (VAD, STT, LLM, TTS)
   * Models are loaded in coexist mode to work simultaneously
   * Reference: https://docs.runanywhere.ai/web/installation
   */
  const ensureModels = useCallback(async (): Promise<boolean> => {
    setVoiceState('loading-models');
    setError(null);

    const results = await Promise.all([
      vadLoader.ensure(),
      sttLoader.ensure(),
      llmLoader.ensure(),
      ttsLoader.ensure(),
    ]);

    if (results.every(Boolean)) {
      setVoiceState('idle');
      return true;
    }

    setError('Failed to load one or more voice models');
    setVoiceState('idle');
    return false;
  }, [vadLoader, sttLoader, llmLoader, ttsLoader]);

  /**
   * Start listening for voice input
   * Uses VAD to detect when user starts/stops speaking
   * Reference: https://docs.runanywhere.ai/web/vad
   */
  const startListening = useCallback(async () => {
    if (isProcessingRef.current) return;

    setTranscript('');
    setResponse('');
    setError(null);

    // Check if all models are loaded
    const anyMissing = !ModelManager.getLoadedModel(ModelCategory.Audio)
      || !ModelManager.getLoadedModel(ModelCategory.SpeechRecognition)
      || !ModelManager.getLoadedModel(ModelCategory.Language)
      || !ModelManager.getLoadedModel(ModelCategory.SpeechSynthesis);

    if (anyMissing) {
      const ok = await ensureModels();
      if (!ok) return;
    }

    setVoiceState('listening');

    // Initialize audio capture at 16kHz (required for models)
    const mic = new AudioCapture({ sampleRate: 16000 });
    micRef.current = mic;

    // Reset VAD state
    VAD.reset();

    // Subscribe to speech activity events
    vadUnsub.current = VAD.onSpeechActivity((activity) => {
      if (activity === SpeechActivity.Ended) {
        // Speech segment complete, extract audio
        const segment = VAD.popSpeechSegment();
        // Only process segments longer than ~100ms to avoid noise
        if (segment && segment.samples.length > 1600) {
          processVoiceInput(segment.samples);
        }
      }
    });

    // Start microphone and feed audio to VAD
    await mic.start(
      (chunk) => { 
        VAD.processSamples(chunk); 
      },
      (level) => { 
        setAudioLevel(level); 
      },
    );
  }, [ensureModels]);

  /**
   * Process voice input through STT -> LLM -> TTS pipeline using VoicePipeline
   * Reference: https://docs.runanywhere.ai/web/voice-agent
   */
  const processVoiceInput = useCallback(async (audioData: Float32Array) => {
    if (isProcessingRef.current) return;
    isProcessingRef.current = true;

    // Stop mic during processing
    micRef.current?.stop();
    vadUnsub.current?.();
    setVoiceState('processing');

    try {
      // Initialize pipeline if needed
      if (!pipelineRef.current) {
        pipelineRef.current = new VoicePipeline();
      }

      const systemPrompt = `You are AuraFit, a friendly AI health and fitness coach. 
Provide personalized wellness advice including:
- Workout suggestions based on fitness level
- Hydration reminders
- Sleep improvement tips
- Basic nutrition guidance

Keep responses concise (2-3 sentences) and motivating. Always prioritize user safety and recommend consulting healthcare professionals for medical concerns.`;

      // Process the full voice turn with callbacks for state updates
      const result = await pipelineRef.current.processTurn(
        audioData,
        {
          maxTokens: 150,
          temperature: 0.7,
          systemPrompt,
        },
        {
          onTranscription: (text) => {
            setTranscript(text);
            setConversationHistory(prev => [...prev, { role: 'user', content: text }]);
          },
          onResponseToken: (_token, accumulated) => {
            setResponse(accumulated);
          },
          onResponseComplete: (text) => {
            setResponse(text);
            setConversationHistory(prev => [...prev, { role: 'assistant', content: text }]);
          },
          onSynthesisComplete: async (audio, sampleRate) => {
            setVoiceState('speaking');
            const player = new AudioPlayback({ sampleRate });
            await player.play(audio, sampleRate);
            player.dispose();
          },
          onStateChange: (state) => {
            if (state === 'processingSTT') setVoiceState('processing');
            if (state === 'generatingResponse') setVoiceState('processing');
            if (state === 'playingTTS') setVoiceState('speaking');
          },
          onError: (error) => {
            setError(error.message);
            console.error('Voice pipeline error:', error);
          }
        }
      );

      console.log('Voice turn complete:', {
        transcription: result.transcription,
        response: result.response
      });

      setVoiceState('idle');
      setAudioLevel(0);

    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setVoiceState('idle');
      setAudioLevel(0);
    } finally {
      isProcessingRef.current = false;
    }
  }, []);

  /**
   * Stop listening
   */
  const stopListening = useCallback(() => {
    micRef.current?.stop();
    vadUnsub.current?.();
    setVoiceState('idle');
    setAudioLevel(0);
    isProcessingRef.current = false;
  }, []);

  /**
   * Send text query (keyboard input)
   */
  const sendTextQuery = useCallback(async (query: string) => {
    if (!query.trim() || isProcessingRef.current) return;
    
    isProcessingRef.current = true;
    setTranscript(query);
    setResponse('');
    setError(null);
    setVoiceState('processing');

    // Check if LLM is loaded
    if (!ModelManager.getLoadedModel(ModelCategory.Language)) {
      const ok = await ensureModels();
      if (!ok) {
        isProcessingRef.current = false;
        return;
      }
    }

    try {
      // Add to conversation history
      setConversationHistory(prev => [...prev, { role: 'user', content: query }]);

      const systemPrompt = `You are AuraFit, a friendly AI health and fitness coach. 
Provide personalized wellness advice including:
- Workout suggestions based on fitness level
- Hydration reminders
- Sleep improvement tips
- Basic nutrition guidance

Keep responses concise (2-3 sentences) and motivating. Always prioritize user safety and recommend consulting healthcare professionals for medical concerns.`;

      let fullResponse = '';
      const { stream } = await TextGeneration.generateStream(query, {
        maxTokens: 150,
        temperature: 0.7,
        systemPrompt,
      });

      // Stream tokens
      for await (const token of stream) {
        fullResponse += token;
        setResponse(fullResponse);
      }

      // Add to conversation history
      setConversationHistory(prev => [...prev, { role: 'assistant', content: fullResponse }]);

      setVoiceState('idle');
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setVoiceState('idle');
    } finally {
      isProcessingRef.current = false;
    }
  }, [ensureModels]);

  // Check which loaders are still loading
  const pendingLoaders = [
    { label: 'VAD', loader: vadLoader },
    { label: 'STT', loader: sttLoader },
    { label: 'LLM', loader: llmLoader },
    { label: 'TTS', loader: ttsLoader },
  ].filter((l) => l.loader.state !== 'ready');

  return (
    <div className="tab-panel aurafit-panel">
      <div className="aurafit-header">
        <h2>AuraFit - AI Wellness Assistant</h2>
        <p className="subtitle">Privacy-first health coaching powered by on-device AI</p>
      </div>

      {/* Model loading banner */}
      {pendingLoaders.length > 0 && voiceState === 'idle' && (
        <ModelBanner
          state={pendingLoaders[0].loader.state}
          progress={pendingLoaders[0].loader.progress}
          error={pendingLoaders[0].loader.error}
          onLoad={ensureModels}
          label={`AuraFit Models (${pendingLoaders.map((l) => l.label).join(', ')})`}
        />
      )}

      {/* Error display */}
      {error && (
        <div className="model-banner">
          <span className="error-text">{error}</span>
        </div>
      )}

      {/* View selector */}
      <div className="aurafit-nav">
        <button 
          className={`nav-btn ${activeView === 'home' ? 'active' : ''}`}
          onClick={() => setActiveView('home')}
        >
          🏠 Home
        </button>
        <button 
          className={`nav-btn ${activeView === 'chat' ? 'active' : ''}`}
          onClick={() => setActiveView('chat')}
        >
          💬 AI Coach
        </button>
        <button 
          className={`nav-btn ${activeView === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveView('dashboard')}
        >
          📊 Dashboard
        </button>
        <button 
          className={`nav-btn ${activeView === 'tracker' ? 'active' : ''}`}
          onClick={() => setActiveView('tracker')}
        >
          📝 Tracker
        </button>
        <button 
          className={`nav-btn ${activeView === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveView('analytics')}
        >
          📈 Analytics
        </button>
        <button 
          className={`nav-btn ${activeView === 'mood' ? 'active' : ''}`}
          onClick={() => setActiveView('mood')}
        >
          😊 Mood
        </button>
        <button 
          className={`nav-btn ${activeView === 'habits' ? 'active' : ''}`}
          onClick={() => setActiveView('habits')}
        >
          ✅ Habits
        </button>
        <button 
          className={`nav-btn ${activeView === 'workout' ? 'active' : ''}`}
          onClick={() => setActiveView('workout')}
        >
          💪 Workout
        </button>
        <button 
          className={`nav-btn ${activeView === 'summary' ? 'active' : ''}`}
          onClick={() => setActiveView('summary')}
        >
          📋 Summary
        </button>
      </div>

      {/* Home View */}
      {activeView === 'home' && (
        <div className="aurafit-home">
          <HeroSection />
          <HealthDashboard healthData={healthData} />
        </div>
      )}

      {/* AI Coach View */}
      {activeView === 'chat' && (
        <div className="aurafit-chat">
          {/* Voice interaction orb */}
          <div className="voice-center">
            <div 
              className="voice-orb" 
              data-state={voiceState} 
              style={{ '--level': audioLevel } as React.CSSProperties}
            >
              {voiceState === 'speaking' ? (
                <WaveformAnimation />
              ) : (
                <div className="voice-orb-inner" />
              )}
            </div>

            {/* Status indicator */}
            <p className="voice-status">
              {voiceState === 'idle' && 'Tap microphone to start'}
              {voiceState === 'loading-models' && 'Loading AI models...'}
              {voiceState === 'listening' && 'Listening... speak now'}
              {voiceState === 'processing' && 'Processing...'}
              {voiceState === 'speaking' && 'Speaking...'}
            </p>

            {/* Microphone button */}
            {voiceState === 'idle' || voiceState === 'loading-models' ? (
              <button
                className="btn btn-primary btn-lg"
                onClick={startListening}
                disabled={voiceState === 'loading-models'}
                title="Start voice input"
              >
                🎤 Start Voice Chat
              </button>
            ) : voiceState === 'listening' ? (
              <button 
                className="btn btn-danger btn-lg" 
                onClick={stopListening}
                title="Stop listening"
              >
                ⏹ Stop
              </button>
            ) : null}
          </div>

          {/* Conversation display */}
          <div className="conversation-container">
            {conversationHistory.map((msg, idx) => (
              <div 
                key={idx} 
                className={`message ${msg.role === 'user' ? 'user-message' : 'assistant-message'}`}
              >
                <strong>{msg.role === 'user' ? 'You' : 'AuraFit'}:</strong>
                <p>{msg.content}</p>
              </div>
            ))}
            
            {/* Show current transcript and response */}
            {transcript && !conversationHistory.find(m => m.content === transcript) && (
              <div className="message user-message">
                <strong>You:</strong>
                <p>{transcript}</p>
              </div>
            )}
            
            {response && !conversationHistory.find(m => m.content === response) && (
              <div className="message assistant-message">
                <strong>AuraFit:</strong>
                <p>{response}</p>
              </div>
            )}
          </div>

          {/* Text input for keyboard queries */}
          <div className="text-input-container">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                const input = e.currentTarget.elements.namedItem('query') as HTMLInputElement;
                sendTextQuery(input.value);
                input.value = '';
              }}
            >
              <input
                type="text"
                name="query"
                placeholder="Type your question (e.g., 'Suggest a workout for today')"
                disabled={voiceState !== 'idle'}
                className="text-input"
              />
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={voiceState !== 'idle'}
              >
                Send
              </button>
            </form>
          </div>

          {/* Quick action buttons */}
          <div className="quick-actions">
            <button 
              className="quick-btn"
              onClick={() => sendTextQuery('Suggest a workout for today')}
              disabled={voiceState !== 'idle'}
            >
              Workout Ideas
            </button>
            <button 
              className="quick-btn"
              onClick={() => sendTextQuery('How can I improve my sleep?')}
              disabled={voiceState !== 'idle'}
            >
              Sleep Tips
            </button>
            <button 
              className="quick-btn"
              onClick={() => sendTextQuery('Give me healthy eating habits')}
              disabled={voiceState !== 'idle'}
            >
              Nutrition Advice
            </button>
          </div>
        </div>
      )}

      {/* Health Tracker View */}
      {activeView === 'tracker' && (
        <HealthTracker 
          healthData={healthData} 
          onUpdateHealth={setHealthData}
        />
      )}

      {/* Dashboard View */}
      {activeView === 'dashboard' && (
        <HealthDashboard healthData={healthData} />
      )}

      {/* Analytics View */}
      {activeView === 'analytics' && (
        <WeeklyAnalytics />
      )}

      {/* Mood Assistant View */}
      {activeView === 'mood' && (
        <MoodAssistant llmLoader={llmLoader} />
      )}

      {/* Habits View */}
      {activeView === 'habits' && (
        <HabitTrackerView />
      )}

      {/* Workout Generator View */}
      {activeView === 'workout' && (
        <WorkoutGenerator llmLoader={llmLoader} />
      )}

      {/* Daily Summary View */}
      {activeView === 'summary' && (
        <DailySummary 
          healthData={healthData}
          llmLoader={llmLoader}
        />
      )}
    </div>
  );
}
