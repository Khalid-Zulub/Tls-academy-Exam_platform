import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { questionsAPI, answersAPI } from '../services/api';
import QuestionCard from '../components/QuestionCard';
import ProgressPanel from '../components/ProgressPanel';
import Results from '../components/Results';
import { getTopic, topicStyle } from '../utils/topicColors';
import './Exam.css';

const Exam = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [sessionId, setSessionId] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [examStarted, setExamStarted] = useState(false);
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [progress, setProgress] = useState({});
  const [questionStartTime, setQuestionStartTime] = useState(null);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    initializeExam();
  }, [token, navigate]);

  // Reset question start time when question changes
  useEffect(() => {
    if (questions.length > 0 && currentQuestionIndex >= 0) {
      setQuestionStartTime(Date.now());
    }
  }, [currentQuestionIndex, questions.length]);

  const initializeExam = async () => {
    try {
      // Get exam instance ID from URL
      const instanceId = window.location.pathname.split('/exam/')[1];
      
      if (!instanceId) {
        navigate('/exam-instances');
        return;
      }

      // Check if exam is already submitted
      try {
        const resultResponse = await answersAPI.getResult(instanceId);
        if (resultResponse.data.success) {
          // Exam already submitted, redirect to results
          navigate(`/exam-result/${instanceId}`);
          return;
        }
      } catch (error) {
        // No result found, continue with exam
      }

      // Start exam session with instance ID
      const sessionResponse = await answersAPI.startExam(instanceId);
      if (sessionResponse.data.success) {
        // Check if session is already completed
        if (sessionResponse.data.session.status === 'completed') {
          navigate(`/exam-result/${instanceId}`);
          return;
        }
        setSessionId(sessionResponse.data.session.id);
        setExamStarted(true);
      }

      // Load questions
      const questionsResponse = await questionsAPI.getAll();
      if (questionsResponse.data.success) {
        setQuestions(questionsResponse.data.questions);
      }

      setLoading(false);
    } catch (error) {
      console.error('Error initializing exam:', error);
      if (error.response?.status === 404 || error.response?.status === 400) {
        alert(error.response?.data?.message || 'Exam instance not found or inactive');
        navigate('/exam-instances');
      }
      setLoading(false);
    }
  };

  const handleAnswerSelect = (answer) => {
    setAnswers({
      ...answers,
      [questions[currentQuestionIndex].id]: answer
    });
  };

  const handleTimeUp = async () => {
    const question = questions[currentQuestionIndex];
    if (!question) return;

    // Calculate actual time taken
    const timeTaken = questionStartTime 
      ? Math.floor((Date.now() - questionStartTime) / 1000)
      : question.time_limit || 90;

    // Submit empty answer (time expired)
    try {
      await answersAPI.submitAnswer({
        sessionId,
        questionId: question.id,
        selectedAnswer: null,
        timeTaken: timeTaken,
        timeExpired: true
      });
    } catch (error) {
      console.error('Error submitting timed out answer:', error);
    }
  };

  const handleNext = async (selectedAnswer) => {
    const question = questions[currentQuestionIndex];
    if (!question || !sessionId) return;

    // Calculate actual time taken
    const timeTaken = questionStartTime 
      ? Math.floor((Date.now() - questionStartTime) / 1000)
      : 0;

    try {
      // Submit current answer
      await answersAPI.submitAnswer({
        sessionId,
        questionId: question.id,
        selectedAnswer: selectedAnswer || null,
        timeTaken: timeTaken,
        timeExpired: false
      });

      // Move to next question or finish exam
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        // Last question - submit exam
        await handleSubmitExam();
      }
    } catch (error) {
      console.error('Error submitting answer:', error);
      alert('Error submitting answer. Please try again.');
    }
  };

  const handleSubmitExam = async () => {
    try {
      const response = await answersAPI.submitExam(sessionId);
      if (response.data.success) {
        setExamSubmitted(true);
        setProgress(response.data.result);
      }
    } catch (error) {
      console.error('Error submitting exam:', error);
      alert('Error submitting exam. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="exam-container">
        <div className="loading">Loading exam...</div>
      </div>
    );
  }

  if (examSubmitted) {
    return <Results result={progress} />;
  }

  if (!examStarted || questions.length === 0) {
    return (
      <div className="exam-container">
        <div className="error">Failed to start exam. Please try again.</div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = answers[currentQuestion.id] || null;
  const isLast = currentQuestionIndex === questions.length - 1;
  // Topics in exam order, for the legend under the question grid
  const examTopics = [...new Map(questions.map(q => {
    const t = getTopic(q.section);
    return [t.key, t];
  })).values()];

  return (
    <div className="exam-container" style={topicStyle(currentQuestion.section)}>
      <div className="exam-header">
        <div>
          <h1>Telesom Academy - Full Stack Developer Exam</h1>
          <div className="exam-info">
            <span>Total Questions: {questions.length}</span>
            <span>Total Time: {questions.length > 0 ? Math.floor(questions.reduce((sum, q) => sum + (q.time_limit || 90), 0) / 60) : 0} minutes</span>
          </div>
        </div>
      </div>

      <div className="exam-content">
        <div className="exam-main">
          <QuestionCard
            question={currentQuestion}
            currentAnswer={currentAnswer}
            onAnswerSelect={handleAnswerSelect}
            onNext={handleNext}
            onTimeUp={handleTimeUp}
            isLast={isLast}
            timeLimit={currentQuestion?.time_limit || 90}
          />
        </div>

        <div className="exam-sidebar">
          <ProgressPanel 
            sessionId={sessionId} 
            totalQuestions={questions.length}
            onUpdate={setProgress}
          />

          <div className="question-list">
            <h3>Question Progress</h3>
            <p className="question-list-note">Sequential navigation only - use Next button to proceed</p>
            <div className="question-grid">
              {questions.map((q, index) => {
                const isAnswered = answers[q.id] !== undefined;
                const isCurrent = index === currentQuestionIndex;
                const isPast = index < currentQuestionIndex;
                const isFuture = index > currentQuestionIndex;
                
                return (
                  <div
                    key={q.id}
                    style={{ '--cell-topic': getTopic(q.section).color }}
                    className={`question-btn ${isCurrent ? 'current' : ''} ${isAnswered ? 'answered' : ''} ${isPast ? 'past' : ''} ${isFuture ? 'future' : ''}`}
                    title={isFuture ? 'Locked - Answer questions sequentially' : isPast ? 'Already answered' : isCurrent ? 'Current question' : ''}
                  >
                    {index + 1}
                  </div>
                );
              })}
            </div>
            {examTopics.length > 1 && (
              <div className="topic-legend">
                {examTopics.map(t => (
                  <span key={t.key} className="topic-legend-item">
                    <span className="topic-dot" style={{ background: t.color }} />
                    {t.label}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Exam;
