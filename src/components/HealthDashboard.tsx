/**
 * Health Dashboard Component
 * 
 * Displays health metrics with animated counters and progress indicators
 */

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { HealthData } from './AuraFitTab';

interface HealthDashboardProps {
  healthData: HealthData;
}

export function HealthDashboard({ healthData }: HealthDashboardProps) {
  const [animatedSteps, setAnimatedSteps] = useState(0);
  const [animatedSleep, setAnimatedSleep] = useState(0);
  const [animatedWater, setAnimatedWater] = useState(0);

  // Animate counters
  useEffect(() => {
    const duration = 1000; // 1 second
    const steps = 30;
    const stepInterval = duration / steps;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setAnimatedSteps(Math.round(healthData.steps * progress));
      setAnimatedSleep(parseFloat((healthData.sleepHours * progress).toFixed(1)));
      setAnimatedWater(Math.round(healthData.waterIntake * progress));

      if (currentStep >= steps) {
        clearInterval(interval);
      }
    }, stepInterval);

    return () => clearInterval(interval);
  }, [healthData]);

  // Calculate health score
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

  const healthScore = calculateHealthScore(healthData);
  const stepsProgress = Math.min((healthData.steps / 10000) * 100, 100);
  const sleepProgress = Math.min((healthData.sleepHours / 9) * 100, 100);
  const waterProgress = Math.min((healthData.waterIntake / 8) * 100, 100);
  const workoutProgress = healthData.workoutType ? 100 : 0;

  // Calculate estimated calories burned (rough approximation)
  const caloriesBurned = Math.round(
    (healthData.steps * 0.04) + // ~0.04 calories per step
    (healthData.workoutType === 'cardio' ? 400 : 
     healthData.workoutType === 'strength' ? 300 :
     healthData.workoutType === 'hiit' ? 450 :
     healthData.workoutType ? 200 : 0)
  );

  return (
    <div className="health-dashboard">
      <h3>Health Dashboard</h3>
      <p className="subtitle">Your daily wellness metrics at a glance</p>

      <div className="dashboard-cards">
        {/* Steps Card */}
        <motion.div 
          className="dashboard-card"
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="card-icon steps-icon">🚶</div>
          <div className="card-content">
            <h4>Steps Walked</h4>
            <div className="card-value">{animatedSteps.toLocaleString()}</div>
            <div className="card-target">Goal: 10,000</div>
            <div className="metric-progress-bar">
              <motion.div 
                className="metric-progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${stepsProgress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>

        {/* Sleep Card */}
        <motion.div 
          className="dashboard-card"
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="card-icon sleep-icon">😴</div>
          <div className="card-content">
            <h4>Sleep Hours</h4>
            <div className="card-value">{animatedSleep}h</div>
            <div className="card-target">Optimal: 7-9h</div>
            <div className="metric-progress-bar">
              <motion.div 
                className="metric-progress-fill sleep-fill"
                initial={{ width: 0 }}
                animate={{ width: `${sleepProgress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                style={{
                  backgroundColor: healthData.sleepHours >= 7 && healthData.sleepHours <= 9 
                    ? '#22c55e' 
                    : '#ff9800'
                }}
              />
            </div>
          </div>
        </motion.div>

        {/* Water Card */}
        <motion.div 
          className="dashboard-card"
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="card-icon water-icon">💧</div>
          <div className="card-content">
            <h4>Water Intake</h4>
            <div className="card-value">{animatedWater}</div>
            <div className="card-target">Goal: 8 glasses</div>
            <div className="metric-progress-bar">
              <motion.div 
                className="metric-progress-fill water-fill"
                initial={{ width: 0 }}
                animate={{ width: `${waterProgress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>

        {/* Workout Card */}
        <motion.div 
          className="dashboard-card"
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="card-icon workout-icon">💪</div>
          <div className="card-content">
            <h4>Workout Activity</h4>
            <div className="card-value">
              {healthData.workoutType ? '✓' : '—'}
            </div>
            <div className="card-target">
              {healthData.workoutType 
                ? healthData.workoutType.charAt(0).toUpperCase() + healthData.workoutType.slice(1)
                : 'No workout'}
            </div>
            <div className="metric-progress-bar">
              <motion.div 
                className="metric-progress-fill workout-fill"
                initial={{ width: 0 }}
                animate={{ width: `${workoutProgress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>

        {/* Calories Card */}
        <motion.div 
          className="dashboard-card"
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="card-icon calories-icon">🔥</div>
          <div className="card-content">
            <h4>Calories Burned</h4>
            <div className="card-value">{caloriesBurned}</div>
            <div className="card-target">Estimated</div>
            <div className="metric-progress-bar">
              <motion.div 
                className="metric-progress-fill calories-fill"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((caloriesBurned / 2000) * 100, 100)}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>

        {/* Health Score Card */}
        <motion.div 
          className="dashboard-card dashboard-score-card"
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="card-icon score-icon">⭐</div>
          <div className="card-content">
            <h4>Health Score</h4>
            <div className="card-value score-large">{healthScore}</div>
            <div className="card-target">/ 100</div>
            <div className="circular-progress">
              <svg viewBox="0 0 100 100" className="progress-ring">
                <circle
                  className="progress-ring-bg"
                  cx="50"
                  cy="50"
                  r="45"
                />
                <motion.circle
                  className="progress-ring-fill"
                  cx="50"
                  cy="50"
                  r="45"
                  initial={{ strokeDashoffset: 283 }}
                  animate={{ strokeDashoffset: 283 - (283 * healthScore) / 100 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
