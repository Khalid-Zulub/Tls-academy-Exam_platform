import pool from '../config/database.js';

// Get dashboard statistics for a specific instance
export const getDashboardStats = async (req, res) => {
  try {
    const { instanceId } = req.query;

    if (!instanceId) {
      return res.status(400).json({
        success: false,
        message: 'Exam instance ID is required'
      });
    }

    // Total users who have sessions for this instance
    const [usersCount] = await pool.execute(
      'SELECT COUNT(DISTINCT user_id) as total FROM exam_sessions WHERE exam_instance_id = ?',
      [instanceId]
    );
    const totalUsers = usersCount[0].total;

    // Current active sessions for this instance
    const [activeSessions] = await pool.execute(
      'SELECT COUNT(*) as total FROM exam_sessions WHERE exam_instance_id = ? AND status = "in_progress"',
      [instanceId]
    );
    const activeSessionsCount = activeSessions[0].total;

    // Total completed exams for this instance
    const [completedExams] = await pool.execute(
      'SELECT COUNT(*) as total FROM exam_sessions WHERE exam_instance_id = ? AND status = "completed"',
      [instanceId]
    );
    const completedExamsCount = completedExams[0].total;

    res.json({
      success: true,
      stats: {
        totalUsers,
        activeSessions: activeSessionsCount,
        completedExams: completedExamsCount
      }
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard statistics'
    });
  }
};

// Get all users with their exam progress for a specific instance
export const getAllUsersProgress = async (req, res) => {
  try {
    const { instanceId } = req.query;

    if (!instanceId) {
      return res.status(400).json({
        success: false,
        message: 'Exam instance ID is required'
      });
    }

    const [users] = await pool.execute(
      `SELECT 
        u.id,
        u.name,
        u.email,
        u.mobile,
        u.profile_image,
        u.created_at,
        es.id as session_id,
        es.status as exam_status,
        es.started_at,
        es.submitted_at,
        es.total_questions,
        es.questions_answered,
        es.correct_answers,
        es.score,
        es.percentage,
        es.grade,
        (SELECT COUNT(*) FROM answers WHERE session_id = es.id AND is_correct = 0) as incorrect_answers,
        (SELECT MAX(q.question_number) FROM questions q 
         INNER JOIN answers a ON q.id = a.question_id 
         WHERE a.session_id = es.id) as current_question
      FROM users u
      INNER JOIN exam_sessions es ON u.id = es.user_id 
        AND es.exam_instance_id = ?
        AND es.id = (SELECT id FROM exam_sessions 
                     WHERE user_id = u.id AND exam_instance_id = ? 
                     ORDER BY started_at DESC LIMIT 1)
      ORDER BY u.created_at DESC`,
      [instanceId, instanceId]
    );

    // Format the data
    const formattedUsers = users.map(user => ({
      id: user.id,
      name: user.name,
      email: user.email,
      mobile: user.mobile,
      profileImage: user.profile_image || null,
      registeredAt: user.created_at,
      exam: {
        sessionId: user.session_id,
        status: user.exam_status || 'not_started',
        startedAt: user.started_at,
        submittedAt: user.submitted_at,
        currentQuestion: user.current_question || 0,
        totalQuestions: user.total_questions || 40,
        questionsAnswered: user.questions_answered || 0,
        correctAnswers: user.correct_answers || 0,
        incorrectAnswers: user.incorrect_answers || 0,
        score: user.score || 0,
        percentage: user.percentage || 0,
        grade: user.grade || '-'
      }
    }));

    res.json({
      success: true,
      users: formattedUsers
    });
  } catch (error) {
    console.error('Get users progress error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching users progress'
    });
  }
};

// Get user details by ID
export const getUserDetails = async (req, res) => {
  try {
    const { userId } = req.params;

    const [users] = await pool.execute(
      `SELECT 
        u.id,
        u.name,
        u.email,
        u.mobile,
        u.profile_image,
        u.created_at,
        es.id as session_id,
        es.status as exam_status,
        es.started_at,
        es.submitted_at,
        es.total_questions,
        es.questions_answered,
        es.correct_answers,
        es.score,
        es.percentage,
        es.grade
      FROM users u
      LEFT JOIN exam_sessions es ON u.id = es.user_id 
        AND es.id = (SELECT id FROM exam_sessions WHERE user_id = u.id ORDER BY started_at DESC LIMIT 1)
      WHERE u.id = ?`,
      [userId]
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const user = users[0];

    // Get all answers for this user's latest session
    let answers = [];
    if (user.session_id) {
      const [userAnswers] = await pool.execute(
        `SELECT 
          a.id,
          a.question_id,
          a.selected_answer,
          a.is_correct,
          a.time_taken,
          a.time_expired,
          a.answered_at,
          q.question_number,
          q.question_text,
          q.correct_answer
        FROM answers a
        INNER JOIN questions q ON a.question_id = q.id
        WHERE a.session_id = ?
        ORDER BY q.question_number ASC`,
        [user.session_id]
      );
      answers = userAnswers;
    }

    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        registeredAt: user.created_at,
        exam: {
          sessionId: user.session_id,
          status: user.exam_status || 'not_started',
          startedAt: user.started_at,
          submittedAt: user.submitted_at,
          totalQuestions: user.total_questions || 40,
          questionsAnswered: user.questions_answered || 0,
          correctAnswers: user.correct_answers || 0,
          score: user.score || 0,
          percentage: user.percentage || 0,
          grade: user.grade || '-',
          answers
        }
      }
    });
  } catch (error) {
    console.error('Get user details error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching user details'
    });
  }
};
