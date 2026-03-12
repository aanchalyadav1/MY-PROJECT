/**
 * Weekly Analytics Component
 * 
 * Displays weekly trends for health metrics using Chart.js
 */

import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export function WeeklyAnalytics() {
  // Mock weekly data (in production, this would come from stored data)
  const weekLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  const stepsData = [6200, 8100, 7500, 9200, 10500, 8800, 7300];
  const sleepData = [6.5, 7.2, 6.8, 8.1, 7.5, 8.5, 7.0];
  const waterData = [5, 7, 6, 8, 8, 9, 7];

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#1E293B',
        titleColor: '#F1F5F9',
        bodyColor: '#F1F5F9',
        borderColor: '#334155',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        grid: {
          color: '#334155',
        },
        ticks: {
          color: '#94A3B8',
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#94A3B8',
        },
      },
    },
  };

  const stepsChartData = {
    labels: weekLabels,
    datasets: [
      {
        label: 'Steps',
        data: stepsData,
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const sleepChartData = {
    labels: weekLabels,
    datasets: [
      {
        label: 'Sleep (hours)',
        data: sleepData,
        borderColor: '#8b5cf6',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const waterChartData = {
    labels: weekLabels,
    datasets: [
      {
        label: 'Water (glasses)',
        data: waterData,
        borderColor: '#14b8a6',
        backgroundColor: 'rgba(20, 184, 166, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  return (
    <div className="weekly-analytics">
      <h3>Weekly Analytics</h3>
      <p className="subtitle">Track your progress over the past 7 days</p>

      <div className="analytics-grid">
        {/* Steps Chart */}
        <div className="analytics-card">
          <div className="analytics-header">
            <h4>🚶 Steps Trend</h4>
            <span className="analytics-avg">
              Avg: {Math.round(stepsData.reduce((a, b) => a + b) / stepsData.length).toLocaleString()}
            </span>
          </div>
          <div className="chart-container">
            <Line data={stepsChartData} options={chartOptions} />
          </div>
        </div>

        {/* Sleep Chart */}
        <div className="analytics-card">
          <div className="analytics-header">
            <h4>😴 Sleep Trend</h4>
            <span className="analytics-avg">
              Avg: {(sleepData.reduce((a, b) => a + b) / sleepData.length).toFixed(1)}h
            </span>
          </div>
          <div className="chart-container">
            <Line data={sleepChartData} options={chartOptions} />
          </div>
        </div>

        {/* Hydration Chart */}
        <div className="analytics-card">
          <div className="analytics-header">
            <h4>💧 Hydration Trend</h4>
            <span className="analytics-avg">
              Avg: {Math.round(waterData.reduce((a, b) => a + b) / waterData.length)} glasses
            </span>
          </div>
          <div className="chart-container">
            <Line data={waterChartData} options={chartOptions} />
          </div>
        </div>
      </div>

      <div className="analytics-insights">
        <h4>📊 Weekly Insights</h4>
        <div className="insights-list">
          <div className="insight-item">
            <span className="insight-bullet">•</span>
            <span>Your most active day was Friday with {Math.max(...stepsData).toLocaleString()} steps</span>
          </div>
          <div className="insight-item">
            <span className="insight-bullet">•</span>
            <span>Best sleep: {Math.max(...sleepData)}h on Saturday</span>
          </div>
          <div className="insight-item">
            <span className="insight-bullet">•</span>
            <span>You stayed well hydrated on {waterData.filter(w => w >= 8).length} days this week</span>
          </div>
        </div>
      </div>
    </div>
  );
}
