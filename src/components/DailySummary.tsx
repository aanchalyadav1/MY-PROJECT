/**
 * Daily Summary Component
 * 
 * Generates AI-powered daily wellness summary using on-device LLM
 * Analyzes user's health data and provides personalized recommendations
 * 
 * Reference: https://docs.runanywhere.ai/web/llm/generate
 */

import { useState, useCallback } from 'react';
import { ModelCategory, ModelManager } from '@runanywhere/web';
import { TextGeneration } from '@runanywhere/web-llamacpp';
import type { HealthData } from './AuraFitTab';

interface DailySummaryProps {
  healthData: HealthData;
  llmLoader: {
    state: 'idle' | 'downloading' | 'loading' | 'ready' | 'error';
    progress: number;
    error: string | null;
    ensure: () => Promise<boolean>;
  };
}

export function DailySummary({ healthData, llmLoader }: DailySummaryProps) {
  const [summary, setSummary] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<{
    tokensUsed: number;
    tokensPerSecond: number;
    latencyMs: number;
  } | null>(null);

  /**
   * Calculate health score (same logic as HealthTracker)
   */
  const calculateHealthScore = (data: HealthData): number => {
    let score = 0;
    score += Math.min((data.steps / 10000) * 30, 30);
    
    if (data.sleepHours >= 7 && data.sleepHours <= 9) score += 30;
    else if (data.sleepHours >= 6 && data.sleepHours <= 10) score += 20;
    else if (data.sleepHours >= 5 && data.sleepHours <= 11) score += 10;
    
    score += Math.min((data.waterIntake / 8) * 20, 20);
    score += data.workoutType ? 20 : 0;
    
    return Math.round(score);
  };

  /**
   * Generate wellness summary using on-device LLM
   * Reference: https://docs.runanywhere.ai/web/llm/generate
   */
  const generateSummary = useCallback(async () => {
    setIsGenerating(true);
    setError(null);
    setSummary('');
    setMetrics(null);

    // Ensure LLM is loaded
    if (!ModelManager.getLoadedModel(ModelCategory.Language)) {
      const ok = await llmLoader.ensure();
      if (!ok) {
        setError('Failed to load language model');
        setIsGenerating(false);
        return;
      }
    }

    try {
      // Calculate health score
      const healthScore = calculateHealthScore(healthData);

      // Build context-rich prompt
      const prompt = `Analyze this person's daily health habits and provide a personalized wellness summary:

Date: ${healthData.date}
Steps Walked: ${healthData.steps} (Goal: 10,000)
Sleep Hours: ${healthData.sleepHours} hours (Optimal: 7-9 hours)
Water Intake: ${healthData.waterIntake} glasses (Goal: 8 glasses)
Workout: ${healthData.workoutType || 'None'}
Health Score: ${healthScore}/100

Provide:
1. Brief assessment of their health habits (2-3 sentences)
2. Two specific, actionable improvements they can make
3. One positive reinforcement about what they're doing well

Keep the tone friendly, motivating, and supportive.`;

      // System prompt for AI behavior
      const systemPrompt = `You are AuraFit, a friendly AI wellness coach. Provide personalized, evidence-based health advice that is:
- Supportive and motivating
- Specific and actionable
- Safe (always recommend consulting healthcare professionals for medical concerns)
- Concise and easy to understand`;

      // Generate summary with streaming
      let fullSummary = '';
      const { stream, result } = await TextGeneration.generateStream(prompt, {
        maxTokens: 300,
        temperature: 0.7,
        systemPrompt,
      });

      // Stream tokens as they're generated for real-time display
      for await (const token of stream) {
        fullSummary += token;
        setSummary(fullSummary);
      }

      // Get final result with metrics
      const finalResult = await result;
      setMetrics({
        tokensUsed: finalResult.tokensUsed,
        tokensPerSecond: finalResult.tokensPerSecond,
        latencyMs: finalResult.latencyMs,
      });

      console.log('Summary generation metrics:', finalResult);

    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      console.error('Summary generation failed:', err);
    } finally {
      setIsGenerating(false);
    }
  }, [healthData, llmLoader]);

  /**
   * Get wellness insights based on data
   */
  const getInsights = () => {
    const insights = [];
    const score = calculateHealthScore(healthData);

    if (healthData.steps >= 10000) {
      insights.push({ type: 'success', text: 'Great job hitting your step goal!' });
    } else if (healthData.steps >= 5000) {
      insights.push({ type: 'info', text: 'You\'re halfway to your step goal. Keep moving!' });
    } else if (healthData.steps > 0) {
      insights.push({ type: 'warning', text: 'Try to increase your daily steps gradually.' });
    }

    if (healthData.sleepHours >= 7 && healthData.sleepHours <= 9) {
      insights.push({ type: 'success', text: 'Excellent sleep duration!' });
    } else if (healthData.sleepHours < 6) {
      insights.push({ type: 'warning', text: 'Consider getting more sleep for better recovery.' });
    }

    if (healthData.waterIntake >= 8) {
      insights.push({ type: 'success', text: 'Well hydrated!' });
    } else if (healthData.waterIntake < 4) {
      insights.push({ type: 'warning', text: 'Remember to drink more water throughout the day.' });
    }

    if (healthData.workoutType) {
      insights.push({ type: 'success', text: `Great choice with ${healthData.workoutType}!` });
    } else {
      insights.push({ type: 'info', text: 'Consider adding some physical activity today.' });
    }

    return insights;
  };

  const insights = getInsights();
  const healthScore = calculateHealthScore(healthData);

  return (
    <div className="daily-summary">
      <h3>Daily Wellness Summary</h3>
      <p className="subtitle">AI-powered insights for your health journey</p>

      {/* Health Score Overview */}
      <div className="summary-score">
        <div className="score-display">
          <span className="score-number">{healthScore}</span>
          <span className="score-total">/100</span>
        </div>
        <div className="score-date">
          <p>Health Score for {healthData.date}</p>
        </div>
      </div>

      {/* Quick Insights */}
      <div className="quick-insights">
        <h4>Today's Highlights</h4>
        <div className="insights-grid">
          {insights.map((insight, idx) => (
            <div key={idx} className={`insight-card insight-${insight.type}`}>
              <span className="insight-icon">
                {insight.type === 'success' && '✅'}
                {insight.type === 'warning' && '⚠️'}
                {insight.type === 'info' && '💡'}
              </span>
              <span className="insight-text">{insight.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* AI-Generated Summary */}
      <div className="ai-summary-section">
        <h4>AI Health Coach Analysis</h4>
        
        {!summary && !isGenerating && (
          <div className="summary-placeholder">
            <p>Generate a personalized wellness summary using on-device AI</p>
            <p className="help-text">
              The AI will analyze your health data and provide tailored recommendations
            </p>
          </div>
        )}

        {isGenerating && (
          <div className="summary-loading">
            <div className="loading-spinner"></div>
            <p>Analyzing your health data...</p>
          </div>
        )}

        {summary && (
          <div className="summary-content">
            <div className="summary-text">{summary}</div>
            
            {/* Show generation metrics */}
            {metrics && (
              <div className="summary-metrics">
                <span title="Tokens generated">📊 {metrics.tokensUsed} tokens</span>
                <span title="Generation speed">⚡ {metrics.tokensPerSecond.toFixed(1)} tok/s</span>
                <span title="Total latency">⏱️ {metrics.latencyMs}ms</span>
              </div>
            )}
          </div>
        )}

        {error && (
          <div className="summary-error">
            <span>❌ {error}</span>
          </div>
        )}

        {/* Generate Button */}
        <button
          className="btn btn-primary btn-lg"
          onClick={generateSummary}
          disabled={isGenerating || llmLoader.state === 'loading' || llmLoader.state === 'downloading'}
        >
          {isGenerating ? 'Generating...' : summary ? 'Regenerate Summary' : 'Generate Summary'}
        </button>

        {llmLoader.state === 'loading' || llmLoader.state === 'downloading' ? (
          <p className="help-text">Loading AI model... {Math.round(llmLoader.progress * 100)}%</p>
        ) : null}
      </div>

      {/* Data Summary */}
      <div className="data-summary">
        <h4>Your Daily Stats</h4>
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-icon">🚶</div>
            <div className="stat-value">{healthData.steps.toLocaleString()}</div>
            <div className="stat-label">Steps</div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">😴</div>
            <div className="stat-value">{healthData.sleepHours}h</div>
            <div className="stat-label">Sleep</div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">💧</div>
            <div className="stat-value">{healthData.waterIntake}</div>
            <div className="stat-label">Glasses</div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">💪</div>
            <div className="stat-value">{healthData.workoutType ? '✓' : '✗'}</div>
            <div className="stat-label">Workout</div>
          </div>
        </div>
      </div>

      {/* Info about on-device AI */}
      <div className="privacy-info">
        <h4>🔒 Privacy First</h4>
        <p>
          All AI processing happens locally in your browser using RunAnywhere Web SDK.
          Your health data never leaves your device and is not sent to any server.
        </p>
        <a 
          href="https://docs.runanywhere.ai/web/introduction" 
          target="_blank" 
          rel="noopener noreferrer"
          className="learn-more"
        >
          Learn more about on-device AI →
        </a>
      </div>
    </div>
  );
}
