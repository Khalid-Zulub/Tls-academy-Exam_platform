import { useState, useEffect } from 'react';
import Timer from './Timer';
import './QuestionCard.css';

const QuestionCard = ({ 
  question, 
  currentAnswer, 
  onAnswerSelect, 
  onNext, 
  onTimeUp,
  isLast,
  timeLimit = 90 
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState(currentAnswer || null);
  const [timeExpired, setTimeExpired] = useState(false);

  useEffect(() => {
    setSelectedAnswer(currentAnswer || null);
    setTimeExpired(false);
  }, [question?.id, currentAnswer]);

  const handleAnswerSelect = (answer) => {
    if (!timeExpired) {
      setSelectedAnswer(answer);
      onAnswerSelect(answer);
    }
  };

  const handleTimeUp = () => {
    setTimeExpired(true);
    // Auto-submit empty answer (will be marked incorrect)
    onTimeUp();
  };

  const handleNext = () => {
    onNext(selectedAnswer);
  };

  const formatCode = (code) => {
    if (!code) return '';
    return code.split('\n').map((line, index) => (
      <div key={index}>{line || '\u00A0'}</div>
    ));
  };

  return (
    <div className="question-card">
      <div className="question-header">
        <div className="question-number">
          Question {question?.question_number}
        </div>
        <div className="question-section">{question?.section}</div>
      </div>

      <Timer 
        timeLimit={timeLimit} 
        onTimeUp={handleTimeUp}
        questionId={question?.id}
      />

      <div className="question-text">
        {question?.question_text}
      </div>

      {question?.code_snippet && (
        <pre className="question-code"><code>{formatCode(question.code_snippet)}</code></pre>
      )}

      <div className="options-container">
        {['A', 'B', 'C', 'D'].map((option) => {
          const optionText = question?.[`option_${option.toLowerCase()}`];
          const isSelected = selectedAnswer === option;
          const isDisabled = timeExpired;
          // code_options: true/false from the DB (MySQL returns 1/0); null keeps the old "<" heuristic
          const showAsCode = question?.code_options == null
            ? Boolean(optionText && optionText.includes('<'))
            : Boolean(Number(question.code_options));

          return (
            <div
              key={option}
              className={`option ${isSelected ? 'selected' : ''} ${isDisabled ? 'disabled' : ''}`}
              onClick={() => !isDisabled && handleAnswerSelect(option)}
            >
              <div className="option-label">{option})</div>
              <div className="option-content">
                {showAsCode ? (
                  <pre><code>{formatCode(optionText)}</code></pre>
                ) : (
                  <div>{optionText}</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {timeExpired && (
        <div className="time-expired-message">
          ⏰ Time expired! This question will be marked as unanswered.
        </div>
      )}

      <div className="question-actions">
        <button 
          className="btn-next" 
          onClick={handleNext}
          disabled={!selectedAnswer && !timeExpired}
        >
          {isLast ? 'Submit Exam' : 'Next Question'}
        </button>
      </div>
    </div>
  );
};

export default QuestionCard;
