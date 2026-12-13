import { useEffect, useState } from 'react';
import { answersAPI } from '../services/api';
import './ProgressPanel.css';

const ProgressPanel = ({ sessionId, totalQuestions, onUpdate }) => {
  const [progress, setProgress] = useState({
    answered: 0,
    correct: 0,
    score: 0,
    percentage: 0,
    grade: 'F'
  });

  useEffect(() => {
    if (sessionId) {
      fetchProgress();
      const interval = setInterval(fetchProgress, 5000); // Update every 5 seconds
      return () => clearInterval(interval);
    }
  }, [sessionId]);

  const fetchProgress = async () => {
    try {
      const response = await answersAPI.getProgress(sessionId);
      if (response.data.success) {
        const session = response.data.session;
        const percentage = session.total_questions > 0 
          ? ((session.correct_count || 0) / session.total_questions) * 100 
          : 0;
        
        let grade = 'F';
        if (percentage >= 90) grade = 'A+';
        else if (percentage >= 80) grade = 'A';
        else if (percentage >= 75) grade = 'B+';
        else if (percentage >= 70) grade = 'B';
        else if (percentage >= 60) grade = 'C';

        const newProgress = {
          answered: session.answered_count || 0,
          correct: session.correct_count || 0,
          score: session.correct_count || 0,
          percentage: percentage.toFixed(2),
          grade
        };

        setProgress(newProgress);
        if (onUpdate) onUpdate(newProgress);
      }
    } catch (error) {
      console.error('Error fetching progress:', error);
    }
  };

  const getGradeColor = (grade) => {
    switch (grade) {
      case 'A+':
      case 'A':
        return '#28a745';
      case 'B+':
      case 'B':
        return '#17a2b8';
      case 'C':
        return '#ffc107';
      default:
        return '#dc3545';
    }
  };

  return (
    <div className="progress-panel">
      <h3>Progress</h3>
      
      <div className="progress-stats">
        <div className="stat-item">
          <div className="stat-label">Answered</div>
          <div className="stat-value">{progress.answered} / {totalQuestions}</div>
        </div>

        <div className="stat-item">
          <div className="stat-label">Correct</div>
          <div className="stat-value correct">{progress.correct}</div>
        </div>

        <div className="stat-item">
          <div className="stat-label">Score</div>
          <div className="stat-value">{progress.score} / {totalQuestions}</div>
        </div>
      </div>

      <div className="progress-bar-container">
        <div className="progress-label">
          Completion: {((progress.answered / totalQuestions) * 100).toFixed(0)}%
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${(progress.answered / totalQuestions) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="grade-display">
        <div className="grade-label">Current Grade</div>
        <div 
          className="grade-value" 
          style={{ color: getGradeColor(progress.grade) }}
        >
          {progress.grade}
        </div>
        <div className="grade-percentage">{progress.percentage}%</div>
      </div>
    </div>
  );
};

export default ProgressPanel;
