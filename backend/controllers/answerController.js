import pool from '../config/database.js';

// Start exam session
export const startExam = async (req, res) => {
  try {
    const userId = req.userId;
    const { examInstanceId } = req.body;

    if (!examInstanceId) {
      return res.status(400).json({
        success: false,
        message: 'Exam instance ID is required'
      });
    }

    // Verify exam instance exists and is active
    const [instances] = await pool.execute(
      'SELECT id, is_active FROM exam_instances WHERE id = ?',
      [examInstanceId]
    );

    if (instances.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Exam instance not found'
      });
    }

    if (!instances[0].is_active) {
      return res.status(400).json({
        success: false,
        message: 'This exam instance is not active'
      });
    }

    // Check if user has an active session for this instance
    const [activeSessions] = await pool.execute(
      'SELECT id FROM exam_sessions WHERE user_id = ? AND exam_instance_id = ? AND status = "in_progress"',
      [userId, examInstanceId]
    );

    if (activeSessions.length > 0) {
      const sessionId = activeSessions[0].id;
      
      // Get session details
      const [sessions] = await pool.execute(
        `SELECT es.*, 
         COUNT(a.id) as answered_count,
         SUM(CASE WHEN a.is_correct = 1 THEN 1 ELSE 0 END) as correct_count
         FROM exam_sessions es
         LEFT JOIN answers a ON es.id = a.session_id
         WHERE es.id = ?
         GROUP BY es.id`,
        [sessionId]
      );

      return res.json({
        success: true,
        message: 'Existing session found',
        session: sessions[0]
      });
    }

    // Get total questions count
    const [questionCount] = await pool.execute('SELECT COUNT(*) as total FROM questions');
    const totalQuestions = questionCount[0].total;

    // Create new session
    const [result] = await pool.execute(
      'INSERT INTO exam_sessions (user_id, exam_instance_id, total_questions) VALUES (?, ?, ?)',
      [userId, examInstanceId, totalQuestions]
    );

    const sessionId = result.insertId;

    res.status(201).json({
      success: true,
      message: 'Exam session started',
      session: {
        id: sessionId,
        user_id: userId,
        exam_instance_id: examInstanceId,
        total_questions: totalQuestions,
        started_at: new Date()
      }
    });
  } catch (error) {
    console.error('Start exam error:', error);
    res.status(500).json({
      success: false,
      message: 'Error starting exam session'
    });
  }
};

// Submit answer
export const submitAnswer = async (req, res) => {
  try {
    const userId = req.userId;
    const { sessionId, questionId, selectedAnswer, timeTaken, timeExpired } = req.body;

    // Validation
    if (!sessionId || !questionId) {
      return res.status(400).json({
        success: false,
        message: 'Session ID and Question ID are required'
      });
    }

    // Verify session belongs to user
    const [sessions] = await pool.execute(
      'SELECT id, status FROM exam_sessions WHERE id = ? AND user_id = ?',
      [sessionId, userId]
    );

    if (sessions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Session not found or access denied'
      });
    }

    if (sessions[0].status !== 'in_progress') {
      return res.status(400).json({
        success: false,
        message: 'Exam session is not active'
      });
    }

    // Get correct answer
    const [questions] = await pool.execute(
      'SELECT correct_answer FROM questions WHERE id = ?',
      [questionId]
    );

    if (questions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    const correctAnswer = questions[0].correct_answer;
    const isCorrect = selectedAnswer && selectedAnswer.toUpperCase() === correctAnswer.toUpperCase();

    // Check if answer already exists
    const [existingAnswers] = await pool.execute(
      'SELECT id FROM answers WHERE session_id = ? AND question_id = ?',
      [sessionId, questionId]
    );

    if (existingAnswers.length > 0) {
      // Update existing answer
      await pool.execute(
        `UPDATE answers 
         SET selected_answer = ?, is_correct = ?, time_taken = ?, time_expired = ?, answered_at = NOW()
         WHERE session_id = ? AND question_id = ?`,
        [selectedAnswer, isCorrect, timeTaken || 0, timeExpired || false, sessionId, questionId]
      );
    } else {
      // Insert new answer
      await pool.execute(
        `INSERT INTO answers (session_id, question_id, selected_answer, is_correct, time_taken, time_expired)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [sessionId, questionId, selectedAnswer, isCorrect, timeTaken || 0, timeExpired || false]
      );
    }

    // Update session statistics
    const [stats] = await pool.execute(
      `SELECT 
        COUNT(*) as answered_count,
        SUM(CASE WHEN is_correct = 1 THEN 1 ELSE 0 END) as correct_count
       FROM answers 
       WHERE session_id = ?`,
      [sessionId]
    );

    const answeredCount = stats[0].answered_count;
    const correctCount = stats[0].correct_count || 0;

    await pool.execute(
      'UPDATE exam_sessions SET questions_answered = ?, correct_answers = ? WHERE id = ?',
      [answeredCount, correctCount, sessionId]
    );

    res.json({
      success: true,
      message: 'Answer submitted successfully',
      isCorrect,
      correctAnswer
    });
  } catch (error) {
    console.error('Submit answer error:', error);
    res.status(500).json({
      success: false,
      message: 'Error submitting answer'
    });
  }
};

// Get session progress
export const getSessionProgress = async (req, res) => {
  try {
    const userId = req.userId;
    const { sessionId } = req.params;

    // Verify session belongs to user
    const [sessions] = await pool.execute(
      `SELECT es.*, 
       COUNT(a.id) as answered_count,
       SUM(CASE WHEN a.is_correct = 1 THEN 1 ELSE 0 END) as correct_count
       FROM exam_sessions es
       LEFT JOIN answers a ON es.id = a.session_id
       WHERE es.id = ? AND es.user_id = ?
       GROUP BY es.id`,
      [sessionId, userId]
    );

    if (sessions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }

    const session = sessions[0];
    const percentage = session.total_questions > 0 
      ? ((session.correct_count || 0) / session.total_questions) * 100 
      : 0;

    // Calculate grade
    let grade = 'F';
    if (percentage >= 90) grade = 'A+';
    else if (percentage >= 80) grade = 'A';
    else if (percentage >= 75) grade = 'B+';
    else if (percentage >= 70) grade = 'B';
    else if (percentage >= 60) grade = 'C';

    res.json({
      success: true,
      session: {
        ...session,
        percentage: percentage.toFixed(2),
        grade
      }
    });
  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching session progress'
    });
  }
};

// Get exam result for a user and instance
export const getExamResult = async (req, res) => {
  try {
    const userId = req.userId;
    const { instanceId } = req.params;

    // Get the latest completed session for this user and instance
    const [sessions] = await pool.execute(
      `SELECT es.*, 
       COUNT(a.id) as answered_count,
       SUM(CASE WHEN a.is_correct = 1 THEN 1 ELSE 0 END) as correct_count
       FROM exam_sessions es
       LEFT JOIN answers a ON es.id = a.session_id
       WHERE es.user_id = ? AND es.exam_instance_id = ? AND es.status = 'completed'
       GROUP BY es.id
       ORDER BY es.submitted_at DESC
       LIMIT 1`,
      [userId, instanceId]
    );

    if (sessions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No completed exam found for this instance'
      });
    }

    const session = sessions[0];
    const correctCount = session.correct_count || 0;

    res.json({
      success: true,
      result: {
        totalQuestions: session.total_questions,
        answered: session.answered_count,
        correct: correctCount,
        score: correctCount,
        percentage: parseFloat(session.percentage) || 0,
        grade: session.grade || 'F'
      }
    });
  } catch (error) {
    console.error('Get exam result error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching exam result'
    });
  }
};

// Submit exam (finalize)
export const submitExam = async (req, res) => {
  try {
    const userId = req.userId;
    const { sessionId } = req.body;

    // Verify session
    const [sessions] = await pool.execute(
      `SELECT es.*, 
       COUNT(a.id) as answered_count,
       SUM(CASE WHEN a.is_correct = 1 THEN 1 ELSE 0 END) as correct_count
       FROM exam_sessions es
       LEFT JOIN answers a ON es.id = a.session_id
       WHERE es.id = ? AND es.user_id = ?
       GROUP BY es.id`,
      [sessionId, userId]
    );

    if (sessions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }

    const session = sessions[0];
    const correctCount = session.correct_count || 0;
    const percentage = session.total_questions > 0 
      ? (correctCount / session.total_questions) * 100 
      : 0;

    // Calculate grade
    let grade = 'F';
    if (percentage >= 90) grade = 'A+';
    else if (percentage >= 80) grade = 'A';
    else if (percentage >= 75) grade = 'B+';
    else if (percentage >= 70) grade = 'B';
    else if (percentage >= 60) grade = 'C';

    // Update session
    await pool.execute(
      `UPDATE exam_sessions 
       SET status = 'completed', 
           submitted_at = NOW(),
           correct_answers = ?,
           percentage = ?,
           grade = ?
       WHERE id = ?`,
      [correctCount, percentage, grade, sessionId]
    );

    res.json({
      success: true,
      message: 'Exam submitted successfully',
      result: {
        totalQuestions: session.total_questions,
        answered: session.answered_count,
        correct: correctCount,
        score: correctCount,
        percentage: percentage.toFixed(2),
        grade
      }
    });
  } catch (error) {
    console.error('Submit exam error:', error);
    res.status(500).json({
      success: false,
      message: 'Error submitting exam'
    });
  }
};
