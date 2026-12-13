import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { examInstancesAPI } from '../services/api';
import './ExamInstanceSelection.css';

const ExamInstanceSelection = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [instances, setInstances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    loadActiveInstances();
  }, [token, navigate]);

  const loadActiveInstances = async () => {
    try {
      const response = await examInstancesAPI.getActive();
      if (response.data.success) {
        setInstances(response.data.instances);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error loading instances:', error);
      setError('Failed to load exam instances');
      setLoading(false);
    }
  };

  const handleSelectInstance = (instanceId, hasSubmitted) => {
    if (hasSubmitted) {
      navigate(`/exam-result/${instanceId}`);
    } else {
      navigate(`/exam/${instanceId}`);
    }
  };

  if (loading) {
    return (
      <div className="instance-selection-container">
        <div className="loading">Loading available exams...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="instance-selection-container">
        <div className="error">{error}</div>
      </div>
    );
  }

  if (instances.length === 0) {
    return (
      <div className="instance-selection-container">
        <div className="no-instances">
          <h2>No Active Exams Available</h2>
          <p>There are currently no active exam instances. Please contact your instructor.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="instance-selection-container">
      <div className="selection-header">
        <div>
          <h1>📝 Select Exam Instance</h1>
          <p className="subtitle">Choose an exam to begin</p>
        </div>
      </div>

      <div className="instances-grid">
        {instances.map((instance) => {
          const hasSubmitted = instance.userStatus?.hasSubmitted || false;
          const userStatus = instance.userStatus;
          
          return (
            <div
              key={instance.id}
              className="instance-card"
              onClick={() => !hasSubmitted && handleSelectInstance(instance.id, hasSubmitted)}
            >
              <div className="instance-header">
                <h3>{instance.name}</h3>
                <span className={`status-badge ${instance.is_active ? 'active' : 'inactive'}`}>
                  {instance.is_active ? 'Active' : 'Inactive'}
                </span>
              </div>

              <div className="instance-details">
                <div className="detail-item">
                  <span className="detail-label">Class:</span>
                  <span className="detail-value">{instance.class_name}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Location:</span>
                  <span className="detail-value">{instance.location}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Pass Mark:</span>
                  <span className="detail-value">{instance.pass_mark}%</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Participants:</span>
                  <span className="detail-value">{instance.total_sessions || 0}</span>
                </div>
                {hasSubmitted && userStatus && (
                  <>
                    <div className="detail-item">
                      <span className="detail-label">Your Score:</span>
                      <span className="detail-value">{userStatus.correctAnswers} / {userStatus.totalQuestions}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Grade:</span>
                      <span className="detail-value" style={{ color: userStatus.grade === 'F' ? '#dc3545' : '#28a745', fontWeight: 'bold' }}>
                        {userStatus.grade}
                      </span>
                    </div>
                  </>
                )}
              </div>

              <button 
                className={hasSubmitted ? "btn-view-result" : "btn-start-exam"}
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectInstance(instance.id, hasSubmitted);
                }}
              >
                {hasSubmitted ? 'View Result →' : 'Start Exam →'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ExamInstanceSelection;
