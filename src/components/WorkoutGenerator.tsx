/**
 * AI Workout Generator Component
 * 
 * Generates structured workout routines using on-device LLM
 */

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ModelCategory, ModelManager } from '@runanywhere/web';
import { TextGeneration } from '@runanywhere/web-llamacpp';

interface WorkoutGeneratorProps {
  llmLoader: {
    state: 'idle' | 'downloading' | 'loading' | 'ready' | 'error';
    progress: number;
    error: string | null;
    ensure: () => Promise<boolean>;
  };
}

export function WorkoutGenerator({ llmLoader }: WorkoutGeneratorProps) {
  const [workoutType, setWorkoutType] = useState('');
  const [duration, setDuration] = useState(20);
  const [fitnessLevel, setFitnessLevel] = useState('intermediate');
  const [workout, setWorkout] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  /**
   * Generate workout using on-device LLM
   */
  const generateWorkout = useCallback(async () => {
    setIsGenerating(true);
    setWorkout('');

    // Ensure LLM is loaded
    if (!ModelManager.getLoadedModel(ModelCategory.Language)) {
      const ok = await llmLoader.ensure();
      if (!ok) {
        setIsGenerating(false);
        return;
      }
    }

    try {
      const prompt = `Create a ${duration}-minute ${workoutType || 'full body'} workout routine for someone at ${fitnessLevel} fitness level.

Include:
1. Warm-up (2-3 exercises)
2. Main workout (4-5 exercises with reps/duration)
3. Cool-down stretches (2-3 exercises)

Format each exercise with clear instructions.`;

      const systemPrompt = `You are AuraFit, a fitness coach. Generate safe, effective workout routines with:
- Clear exercise names and instructions
- Appropriate rep ranges or durations
- Safety considerations
- Modifications for different fitness levels

Keep it structured and easy to follow.`;

      let fullWorkout = '';
      const { stream } = await TextGeneration.generateStream(prompt, {
        maxTokens: 400,
        temperature: 0.7,
        systemPrompt,
      });

      for await (const token of stream) {
        fullWorkout += token;
        setWorkout(fullWorkout);
      }

    } catch (err) {
      console.error('Failed to generate workout:', err);
      setWorkout('Unable to generate workout. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  }, [duration, workoutType, fitnessLevel, llmLoader]);

  return (
    <div className="workout-generator">
      <h3>AI Workout Generator</h3>
      <p className="subtitle">Get personalized workout routines powered by AI</p>

      {/* Workout Configuration */}
      <div className="workout-config">
        <div className="config-group">
          <label htmlFor="workout-type">Workout Type</label>
          <select
            id="workout-type"
            value={workoutType}
            onChange={(e) => setWorkoutType(e.target.value)}
            className="form-input"
          >
            <option value="">Full Body</option>
            <option value="cardio">Cardio</option>
            <option value="strength">Strength Training</option>
            <option value="yoga">Yoga Flow</option>
            <option value="hiit">HIIT</option>
            <option value="core">Core & Abs</option>
            <option value="upper body">Upper Body</option>
            <option value="lower body">Lower Body</option>
          </select>
        </div>

        <div className="config-group">
          <label htmlFor="duration">Duration (minutes)</label>
          <div className="duration-selector">
            {[10, 15, 20, 30, 45, 60].map(mins => (
              <button
                key={mins}
                className={`duration-btn ${duration === mins ? 'active' : ''}`}
                onClick={() => setDuration(mins)}
              >
                {mins}
              </button>
            ))}
          </div>
        </div>

        <div className="config-group">
          <label htmlFor="fitness-level">Fitness Level</label>
          <select
            id="fitness-level"
            value={fitnessLevel}
            onChange={(e) => setFitnessLevel(e.target.value)}
            className="form-input"
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        <button
          className="btn btn-primary btn-lg"
          onClick={generateWorkout}
          disabled={isGenerating}
          style={{ width: '100%' }}
        >
          {isGenerating ? 'Generating Workout...' : '✨ Generate Workout'}
        </button>
      </div>

      {/* Generated Workout */}
      {workout && (
        <motion.div 
          className="workout-result"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="workout-header">
            <h4>Your Custom Workout</h4>
            <div className="workout-meta">
              <span>⏱️ {duration} min</span>
              <span>📊 {fitnessLevel}</span>
              <span>💪 {workoutType || 'Full Body'}</span>
            </div>
          </div>
          <div className="workout-content">
            {workout}
          </div>
        </motion.div>
      )}

      {/* Quick Workout Templates */}
      {!workout && !isGenerating && (
        <div className="workout-templates">
          <h4>Quick Templates</h4>
          <div className="templates-grid">
            <motion.button
              className="template-card"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setWorkoutType('morning yoga');
                setDuration(15);
                setFitnessLevel('beginner');
              }}
            >
              <span className="template-icon">🌅</span>
              <span className="template-name">Morning Yoga</span>
              <span className="template-duration">15 min</span>
            </motion.button>

            <motion.button
              className="template-card"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setWorkoutType('hiit');
                setDuration(20);
                setFitnessLevel('intermediate');
              }}
            >
              <span className="template-icon">⚡</span>
              <span className="template-name">Quick HIIT</span>
              <span className="template-duration">20 min</span>
            </motion.button>

            <motion.button
              className="template-card"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setWorkoutType('strength');
                setDuration(30);
                setFitnessLevel('intermediate');
              }}
            >
              <span className="template-icon">💪</span>
              <span className="template-name">Strength Build</span>
              <span className="template-duration">30 min</span>
            </motion.button>

            <motion.button
              className="template-card"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setWorkoutType('stretching and mobility');
                setDuration(10);
                setFitnessLevel('beginner');
              }}
            >
              <span className="template-icon">🤸</span>
              <span className="template-name">Stretch & Flex</span>
              <span className="template-duration">10 min</span>
            </motion.button>
          </div>
        </div>
      )}
    </div>
  );
}
