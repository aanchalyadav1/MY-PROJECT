/**
 * Mood & Stress Assistant Component
 * 
 * Allows users to select their current mood and get AI-powered suggestions
 * for breathing exercises, meditation, and stress relief activities
 */

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ModelCategory, ModelManager } from '@runanywhere/web';
import { TextGeneration } from '@runanywhere/web-llamacpp';

type MoodType = 'happy' | 'tired' | 'stressed' | 'motivated' | '';

interface MoodAssistantProps {
  llmLoader: {
    state: 'idle' | 'downloading' | 'loading' | 'ready' | 'error';
    progress: number;
    error: string | null;
    ensure: () => Promise<boolean>;
  };
}

export function MoodAssistant({ llmLoader }: MoodAssistantProps) {
  const [selectedMood, setSelectedMood] = useState<MoodType>('');
  const [suggestions, setSuggestions] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const moods = [
    { id: 'happy', label: 'Happy', emoji: '😊', color: '#22c55e' },
    { id: 'tired', label: 'Tired', emoji: '😴', color: '#6366f1' },
    { id: 'stressed', label: 'Stressed', emoji: '😰', color: '#f59e0b' },
    { id: 'motivated', label: 'Motivated', emoji: '🔥', color: '#ef4444' },
  ];

  /**
   * Generate mood-based suggestions using AI
   */
  const generateSuggestions = useCallback(async (mood: MoodType) => {
    if (!mood) return;

    setIsGenerating(true);
    setSuggestions('');

    // Ensure LLM is loaded
    if (!ModelManager.getLoadedModel(ModelCategory.Language)) {
      const ok = await llmLoader.ensure();
      if (!ok) {
        setIsGenerating(false);
        return;
      }
    }

    try {
      const prompt = `I'm feeling ${mood} right now. What wellness activities would you suggest to help me feel better?`;

      const systemPrompt = `You are AuraFit, a compassionate wellness coach. Based on the user's mood, suggest 2-3 specific activities from these categories:
- Breathing exercises (e.g., box breathing, 4-7-8 technique)
- Meditation or mindfulness practices
- Light physical activities or stretches
- Rest and recovery tips

Keep suggestions practical, brief (3-4 sentences), and encouraging.`;

      let fullResponse = '';
      const { stream } = await TextGeneration.generateStream(prompt, {
        maxTokens: 200,
        temperature: 0.7,
        systemPrompt,
      });

      for await (const token of stream) {
        fullResponse += token;
        setSuggestions(fullResponse);
      }

    } catch (err) {
      console.error('Failed to generate suggestions:', err);
      setSuggestions('Unable to generate suggestions. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  }, [llmLoader]);

  const handleMoodSelect = (mood: MoodType) => {
    setSelectedMood(mood);
    generateSuggestions(mood);
  };

  return (
    <div className="mood-assistant">
      <h3>Mood & Stress Assistant</h3>
      <p className="subtitle">How are you feeling today?</p>

      {/* Mood Selection */}
      <div className="mood-grid">
        {moods.map((mood) => (
          <motion.button
            key={mood.id}
            className={`mood-card ${selectedMood === mood.id ? 'mood-selected' : ''}`}
            onClick={() => handleMoodSelect(mood.id as MoodType)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              borderColor: selectedMood === mood.id ? mood.color : 'transparent'
            }}
          >
            <div className="mood-emoji" style={{ fontSize: '48px' }}>
              {mood.emoji}
            </div>
            <div className="mood-label">{mood.label}</div>
          </motion.button>
        ))}
      </div>

      {/* AI Suggestions */}
      {(suggestions || isGenerating) && (
        <motion.div 
          className="mood-suggestions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h4>💡 Personalized Suggestions</h4>
          {isGenerating ? (
            <div className="suggestions-loading">
              <div className="loading-spinner"></div>
              <p>Generating personalized suggestions...</p>
            </div>
          ) : (
            <div className="suggestions-content">
              {suggestions}
            </div>
          )}
        </motion.div>
      )}

      {/* Quick Activities */}
      <div className="quick-activities">
        <h4>Quick Activities</h4>
        <div className="activities-grid">
          <div className="activity-card">
            <span className="activity-icon">🧘</span>
            <span className="activity-name">5-Min Meditation</span>
          </div>
          <div className="activity-card">
            <span className="activity-icon">🌬️</span>
            <span className="activity-name">Box Breathing</span>
          </div>
          <div className="activity-card">
            <span className="activity-icon">🚶</span>
            <span className="activity-name">Short Walk</span>
          </div>
          <div className="activity-card">
            <span className="activity-icon">🎵</span>
            <span className="activity-name">Calming Music</span>
          </div>
        </div>
      </div>
    </div>
  );
}
