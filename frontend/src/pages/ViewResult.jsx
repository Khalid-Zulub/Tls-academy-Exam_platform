import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { answersAPI } from '../services/api';
import Results from '../components/Results';
import './ViewResult.css';

const ViewResult = () => {
  const { instanceId } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    if (instanceId) {
      loadResult();
    }
  }, [token, instanceId, navigate]);

  const loadResult = async () => {
    try {
      const response = await answersAPI.getResult(instanceId);
      if (response.data.success) {
        setResult(response.data.result);
      } else {
        setError('Failed to load exam result');
      }
      setLoading(false);
    } catch (error) {
      console.error('Error loading result:', error);
      setError('Failed to load exam result. Please try again.');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="view-result-container">
        <div className="loading">Loading exam result...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="view-result-container">
        <div className="error-message">
          <h2>Error</h2>
          <p>{error}</p>
          <button className="btn-back" onClick={() => navigate('/exam-instances')}>
            Back to Exam Instances
          </button>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="view-result-container">
        <div className="error-message">
          <h2>No Result Found</h2>
          <p>No completed exam result found for this instance.</p>
          <button className="btn-back" onClick={() => navigate('/exam-instances')}>
            Back to Exam Instances
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="view-result-container">
      <Results result={result} />
    </div>
  );
};

export default ViewResult;
