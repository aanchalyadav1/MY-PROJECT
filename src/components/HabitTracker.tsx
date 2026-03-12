/**
 * Habit Tracker Component
 * 
 * Tracks healthy habits and displays streaks
 */

import { useState } from 'react';
import { motion } from 'framer-motion';

interface Habit {
  id: string;
  name: string;
  icon: string;
  completed: boolean;
  streak: number;
  color: string;
}

export function HabitTracker() {
  const [habits, setHabits] = useState<Habit[]>([
    { id: '1', name: 'Drink Water', icon: '💧', completed: false, streak: 3, color: '#14b8a6' },
    { id: '2', name: 'Exercise', icon: '💪', completed: false, streak: 5, color: '#ef4444' },
    { id: '3', name: 'Sleep Early', icon: '😴', completed: false, streak: 2, color: '#8b5cf6' },
    { id: '4', name: 'Meditate', icon: '🧘', completed: false, streak: 7, color: '#06b6d4' },
    { id: '5', name: 'Healthy Meal', icon: '🥗', completed: false, streak: 4, color: '#22c55e' },
    { id: '6', name: 'Stretch', icon: '🤸', completed: false, streak: 1, color: '#f59e0b' },
  ]);

  const toggleHabit = (id: string) => {
    setHabits(habits.map(habit => {
      if (habit.id === id) {
        const newCompleted = !habit.completed;
        return {
          ...habit,
          completed: newCompleted,
          streak: newCompleted ? habit.streak + 1 : habit.streak
        };
      }
      return habit;
    }));
  };

  const completedCount = habits.filter(h => h.completed).length;
  const totalStreak = habits.reduce((sum, h) => sum + h.streak, 0);

  return (
    <div className="habit-tracker-view">
      <h3>Habit Tracker</h3>
      <p className="subtitle">Build healthy habits one day at a time</p>

      {/* Overall Stats */}
      <div className="habit-stats">
        <div className="habit-stat-card">
          <div className="habit-stat-value">{completedCount}/{habits.length}</div>
          <div className="habit-stat-label">Today's Habits</div>
        </div>
        <div className="habit-stat-card streak-card">
          <div className="habit-stat-value">🔥 {totalStreak}</div>
          <div className="habit-stat-label">Total Streak Days</div>
        </div>
      </div>

      {/* Habits Grid */}
      <div className="habits-grid">
        {habits.map((habit) => (
          <motion.div
            key={habit.id}
            className={`habit-card ${habit.completed ? 'habit-completed' : ''}`}
            onClick={() => toggleHabit(habit.id)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              borderColor: habit.completed ? habit.color : 'transparent'
            }}
          >
            <div className="habit-icon" style={{ fontSize: '32px' }}>
              {habit.icon}
            </div>
            <div className="habit-info">
              <div className="habit-name">{habit.name}</div>
              <div className="habit-streak">
                {habit.streak > 0 && (
                  <span>🔥 {habit.streak} day{habit.streak !== 1 ? 's' : ''}</span>
                )}
              </div>
            </div>
            <div className="habit-check">
              {habit.completed ? (
                <motion.div 
                  className="check-icon"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500 }}
                >
                  ✓
                </motion.div>
              ) : (
                <div className="check-empty"></div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Encouragement */}
      {completedCount === habits.length && (
        <motion.div 
          className="habit-celebration"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <div className="celebration-icon">🎉</div>
          <div className="celebration-text">
            Amazing! You've completed all habits today!
          </div>
        </motion.div>
      )}
    </div>
  );
}
