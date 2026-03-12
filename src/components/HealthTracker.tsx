/**
 * Health Tracker Component
 * 
 * Allows users to input daily health metrics and calculates a health score
 * Score is calculated out of 100 based on:
 * - Steps walked (30 points max)
 * - Sleep hours (30 points max)
 * - Water intake (20 points max)
 * - Workout completion (20 points max)
 */

import { useState } from 'react';
import type { HealthData } from './AuraFitTab';

interface HealthTrackerProps {
  healthData: HealthData;
  onUpdateHealth: (data: HealthData) => void;
}

export function HealthTracker({ healthData, onUpdateHealth }: HealthTrackerProps) {
  const [formData, setFormData] = useState(healthData);

  /**
   * Calculate health score out of 100
   * Based on daily health metrics
   */
  const calculateHealthScore = (data: HealthData): number => {
    let score = 0;

    // Steps: 10,000 steps = 30 points max
    const stepsScore = Math.min((data.steps / 10000) * 30, 30);
    score += stepsScore;

    // Sleep: 8 hours = 30 points max, optimal range 7-9 hours
    let sleepScore = 0;
    if (data.sleepHours >= 7 && data.sleepHours <= 9) {
      sleepScore = 30; // Optimal sleep
    } else if (data.sleepHours >= 6 && data.sleepHours <= 10) {
      sleepScore = 20; // Acceptable
    } else if (data.sleepHours >= 5 && data.sleepHours <= 11) {
      sleepScore = 10; // Poor
    }
    score += sleepScore;

    // Water: 8 glasses = 20 points max
    const waterScore = Math.min((data.waterIntake / 8) * 20, 20);
    score += waterScore;

    // Workout: Any workout = 20 points
    const workoutScore = data.workoutType ? 20 : 0;
    score += workoutScore;

    return Math.round(score);
  };

  const healthScore = calculateHealthScore(formData);

  /**
   * Get score category and color
   */
  const getScoreCategory = (score: number): { category: string; color: string; emoji: string } => {
    if (score >= 80) return { category: 'Excellent', color: '#4caf50', emoji: '🌟' };
    if (score >= 60) return { category: 'Good', color: '#8bc34a', emoji: '😊' };
    if (score >= 40) return { category: 'Fair', color: '#ff9800', emoji: '😐' };
    return { category: 'Needs Improvement', color: '#f44336', emoji: '😟' };
  };

  const scoreInfo = getScoreCategory(healthScore);

  /**
   * Handle form input changes
   */
  const handleChange = (field: keyof HealthData, value: string | number) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
  };

  /**
   * Save health data
   */
  const handleSave = () => {
    onUpdateHealth(formData);
    alert('Health data saved! Check the Daily Summary tab for AI insights.');
  };

  /**
   * Reset form
   */
  const handleReset = () => {
    const resetData: HealthData = {
      steps: 0,
      sleepHours: 0,
      waterIntake: 0,
      workoutType: '',
      date: new Date().toISOString().split('T')[0],
    };
    setFormData(resetData);
    onUpdateHealth(resetData);
  };

  return (
    <div className="health-tracker">
      <h3>Daily Health Tracker</h3>
      <p className="subtitle">Track your daily health metrics</p>

      {/* Health Score Display */}
      <div className="health-score-card" style={{ borderColor: scoreInfo.color }}>
        <div className="score-circle" style={{ borderColor: scoreInfo.color }}>
          <div className="score-value" style={{ color: scoreInfo.color }}>
            {healthScore}
          </div>
          <div className="score-label">/ 100</div>
        </div>
        <div className="score-info">
          <h4 style={{ color: scoreInfo.color }}>
            {scoreInfo.emoji} {scoreInfo.category}
          </h4>
          <p>Your health score for today</p>
        </div>
      </div>

      {/* Health Metrics Form */}
      <div className="health-form">
        {/* Date */}
        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            value={formData.date}
            onChange={(e) => handleChange('date', e.target.value)}
            className="form-input"
          />
        </div>

        {/* Steps */}
        <div className="form-group">
          <label htmlFor="steps">
            Steps Walked
            <span className="label-hint"> (Goal: 10,000)</span>
          </label>
          <input
            type="number"
            id="steps"
            min="0"
            max="50000"
            value={formData.steps}
            onChange={(e) => handleChange('steps', parseInt(e.target.value) || 0)}
            className="form-input"
            placeholder="e.g., 8000"
          />
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${Math.min((formData.steps / 10000) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* Sleep */}
        <div className="form-group">
          <label htmlFor="sleep">
            Sleep Hours
            <span className="label-hint"> (Optimal: 7-9 hours)</span>
          </label>
          <input
            type="number"
            id="sleep"
            min="0"
            max="24"
            step="0.5"
            value={formData.sleepHours}
            onChange={(e) => handleChange('sleepHours', parseFloat(e.target.value) || 0)}
            className="form-input"
            placeholder="e.g., 8"
          />
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ 
                width: `${Math.min((formData.sleepHours / 9) * 100, 100)}%`,
                backgroundColor: formData.sleepHours >= 7 && formData.sleepHours <= 9 ? '#4caf50' : '#ff9800'
              }}
            />
          </div>
        </div>

        {/* Water Intake */}
        <div className="form-group">
          <label htmlFor="water">
            Water Intake (glasses)
            <span className="label-hint"> (Goal: 8 glasses)</span>
          </label>
          <input
            type="number"
            id="water"
            min="0"
            max="20"
            step="0.5"
            value={formData.waterIntake}
            onChange={(e) => handleChange('waterIntake', parseFloat(e.target.value) || 0)}
            className="form-input"
            placeholder="e.g., 6"
          />
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${Math.min((formData.waterIntake / 8) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* Workout Type */}
        <div className="form-group">
          <label htmlFor="workout">Workout Type</label>
          <select
            id="workout"
            value={formData.workoutType}
            onChange={(e) => handleChange('workoutType', e.target.value)}
            className="form-input"
          >
            <option value="">No workout today</option>
            <option value="cardio">Cardio (Running, Cycling, etc.)</option>
            <option value="strength">Strength Training</option>
            <option value="yoga">Yoga / Stretching</option>
            <option value="sports">Sports Activity</option>
            <option value="walking">Walking / Light Exercise</option>
            <option value="hiit">HIIT / High Intensity</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Action Buttons */}
        <div className="form-actions">
          <button 
            className="btn btn-primary"
            onClick={handleSave}
          >
            Save Health Data
          </button>
          <button 
            className="btn btn-secondary"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </div>

      {/* Score Breakdown */}
      <div className="score-breakdown">
        <h4>Score Breakdown</h4>
        <div className="breakdown-item">
          <span>Steps (30 pts max)</span>
          <span className="breakdown-score">
            {Math.round(Math.min((formData.steps / 10000) * 30, 30))} pts
          </span>
        </div>
        <div className="breakdown-item">
          <span>Sleep (30 pts max)</span>
          <span className="breakdown-score">
            {(() => {
              if (formData.sleepHours >= 7 && formData.sleepHours <= 9) return 30;
              if (formData.sleepHours >= 6 && formData.sleepHours <= 10) return 20;
              if (formData.sleepHours >= 5 && formData.sleepHours <= 11) return 10;
              return 0;
            })()} pts
          </span>
        </div>
        <div className="breakdown-item">
          <span>Water (20 pts max)</span>
          <span className="breakdown-score">
            {Math.round(Math.min((formData.waterIntake / 8) * 20, 20))} pts
          </span>
        </div>
        <div className="breakdown-item">
          <span>Workout (20 pts max)</span>
          <span className="breakdown-score">
            {formData.workoutType ? 20 : 0} pts
          </span>
        </div>
      </div>

      {/* Health Tips */}
      <div className="health-tips">
        <h4>💡 Quick Tips</h4>
        <ul>
          {formData.steps < 5000 && (
            <li>Try to get at least 5,000 steps today. Take short walking breaks!</li>
          )}
          {formData.sleepHours < 7 && (
            <li>Aim for 7-9 hours of sleep for optimal health and recovery.</li>
          )}
          {formData.waterIntake < 6 && (
            <li>Stay hydrated! Try to drink at least 8 glasses of water daily.</li>
          )}
          {!formData.workoutType && (
            <li>Even light exercise like a 15-minute walk can boost your score!</li>
          )}
          {healthScore >= 80 && (
            <li>Excellent work! Keep up these healthy habits! 🎉</li>
          )}
        </ul>
      </div>
    </div>
  );
}
