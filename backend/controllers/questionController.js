import pool from '../config/database.js';

// Get all questions
export const getAllQuestions = async (req, res) => {
  try {
    const [questions] = await pool.execute(
      'SELECT id, question_number, section, question_text, code_snippet, option_a, option_b, option_c, option_d, code_options, points, time_limit FROM questions ORDER BY question_number ASC'
    );

    res.json({
      success: true,
      count: questions.length,
      questions
    });
  } catch (error) {
    console.error('Get questions error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching questions'
    });
  }
};

// Get single question by ID
export const getQuestionById = async (req, res) => {
  try {
    const { id } = req.params;

    const [questions] = await pool.execute(
      'SELECT id, question_number, section, question_text, code_snippet, option_a, option_b, option_c, option_d, code_options, points, time_limit FROM questions WHERE id = ?',
      [id]
    );

    if (questions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    res.json({
      success: true,
      question: questions[0]
    });
  } catch (error) {
    console.error('Get question error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching question'
    });
  }
};

// Get question by number
export const getQuestionByNumber = async (req, res) => {
  try {
    const { number } = req.params;

    const [questions] = await pool.execute(
      'SELECT id, question_number, section, question_text, code_snippet, option_a, option_b, option_c, option_d, code_options, points, time_limit FROM questions WHERE question_number = ?',
      [number]
    );

    if (questions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    res.json({
      success: true,
      question: questions[0]
    });
  } catch (error) {
    console.error('Get question error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching question'
    });
  }
};
