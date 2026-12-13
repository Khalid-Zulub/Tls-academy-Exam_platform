import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Results.css';

const Results = ({ result }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();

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

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!result) {
    return (
      <div className="results-container">
        <div className="results-card">
          <h2>Loading results...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="results-container">
      <div className="results-card">
        <div className="results-header">
          <h1>🎉 Exam Completed!</h1>
          <p className="subtitle">Telesom Academy - Full Stack Developer Exam</p>
        </div>

        <div className="results-content">
          <div className="grade-display-large">
            <div className="grade-label">Your Grade</div>
            <div 
              className="grade-value-large" 
              style={{ color: getGradeColor(result.grade) }}
            >
              {result.grade}
            </div>
            <div className="grade-percentage-large">{result.percentage}%</div>
          </div>

          <div className="results-stats">
            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-label">Total Questions</div>
              <div className="stat-value">{result.totalQuestions}</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">✅</div>
              <div className="stat-label">Correct Answers</div>
              <div className="stat-value correct">{result.correct}</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">📝</div>
              <div className="stat-label">Answered</div>
              <div className="stat-value">{result.answered}</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">🎯</div>
              <div className="stat-label">Score</div>
              <div className="stat-value">{result.score} / {result.totalQuestions}</div>
            </div>
          </div>

          <div className="results-message">
            {result.percentage >= 90 && (
              <p className="success-message">
                🏆 Excellent work! You have demonstrated outstanding knowledge!
              </p>
            )}
            {result.percentage >= 80 && result.percentage < 90 && (
              <p className="success-message">
                👍 Great job! You have a strong understanding of the material!
              </p>
            )}
            {result.percentage >= 70 && result.percentage < 80 && (
              <p className="info-message">
                📚 Good effort! Keep practicing to improve your skills!
              </p>
            )}
            {result.percentage >= 60 && result.percentage < 70 && (
              <p className="warning-message">
                💪 You passed! Review the material and try again for a better score!
              </p>
            )}
            {result.percentage < 60 && (
              <p className="error-message">
                📖 Don't give up! Review the course materials and try again!
              </p>
            )}
          </div>

          <div className="results-actions">
            <button className="btn-primary" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
