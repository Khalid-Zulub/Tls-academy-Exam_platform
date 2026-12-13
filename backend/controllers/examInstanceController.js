import pool from '../config/database.js';

// Get all exam instances
export const getAllInstances = async (req, res) => {
  try {
    const [instances] = await pool.execute(
      `SELECT 
        ei.*,
        COUNT(DISTINCT es.id) as active_sessions,
        COUNT(DISTINCT CASE WHEN es.status = 'completed' THEN es.id END) as completed_sessions
      FROM exam_instances ei
      LEFT JOIN exam_sessions es ON ei.id = es.exam_instance_id
      GROUP BY ei.id
      ORDER BY ei.created_at DESC`
    );

    res.json({
      success: true,
      instances
    });
  } catch (error) {
    console.error('Get instances error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching exam instances'
    });
  }
};

// Get active exam instances (for students)
export const getActiveInstances = async (req, res) => {
  try {
    const userId = req.userId;
    
    const [instances] = await pool.execute(
      `SELECT 
        ei.*,
        COUNT(DISTINCT es.id) as total_sessions
      FROM exam_instances ei
      LEFT JOIN exam_sessions es ON ei.id = es.exam_instance_id
      WHERE ei.is_active = TRUE
      GROUP BY ei.id
      ORDER BY ei.created_at DESC`
    );

    // Get user's submission status for each instance
    const instancesWithStatus = await Promise.all(
      instances.map(async (instance) => {
        const [userSessions] = await pool.execute(
          `SELECT id, status, score, correct_answers, total_questions, percentage, grade
           FROM exam_sessions 
           WHERE user_id = ? AND exam_instance_id = ? 
           ORDER BY started_at DESC 
           LIMIT 1`,
          [userId, instance.id]
        );

        let userStatus = null;
        if (userSessions.length > 0) {
          const session = userSessions[0];
          userStatus = {
            hasSubmitted: session.status === 'completed',
            status: session.status,
            score: session.score || 0,
            correctAnswers: session.correct_answers || 0,
            totalQuestions: session.total_questions || 40,
            percentage: session.percentage || 0,
            grade: session.grade || '-',
            sessionId: session.id
          };
        }

        return {
          ...instance,
          userStatus
        };
      })
    );

    res.json({
      success: true,
      instances: instancesWithStatus
    });
  } catch (error) {
    console.error('Get active instances error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching active exam instances'
    });
  }
};

// Get single instance by ID
export const getInstanceById = async (req, res) => {
  try {
    const { id } = req.params;

    const [instances] = await pool.execute(
      `SELECT 
        ei.*,
        COUNT(DISTINCT es.id) as total_sessions,
        COUNT(DISTINCT CASE WHEN es.status = 'in_progress' THEN es.id END) as active_sessions,
        COUNT(DISTINCT CASE WHEN es.status = 'completed' THEN es.id END) as completed_sessions
      FROM exam_instances ei
      LEFT JOIN exam_sessions es ON ei.id = es.exam_instance_id
      WHERE ei.id = ?
      GROUP BY ei.id`,
      [id]
    );

    if (instances.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Exam instance not found'
      });
    }

    res.json({
      success: true,
      instance: instances[0]
    });
  } catch (error) {
    console.error('Get instance error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching exam instance'
    });
  }
};

// Create new exam instance
export const createInstance = async (req, res) => {
  try {
    const { name, class_name, location, participants_count, pass_mark, is_active } = req.body;

    // Validation
    if (!name || !class_name || !location) {
      return res.status(400).json({
        success: false,
        message: 'Name, class name, and location are required'
      });
    }

    const [result] = await pool.execute(
      `INSERT INTO exam_instances 
       (name, class_name, location, participants_count, pass_mark, is_active) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        name,
        class_name,
        location,
        participants_count || 0,
        pass_mark || 60,
        is_active !== undefined ? is_active : true
      ]
    );

    res.status(201).json({
      success: true,
      message: 'Exam instance created successfully',
      instance: {
        id: result.insertId,
        name,
        class_name,
        location,
        participants_count: participants_count || 0,
        pass_mark: pass_mark || 60,
        is_active: is_active !== undefined ? is_active : true
      }
    });
  } catch (error) {
    console.error('Create instance error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating exam instance'
    });
  }
};

// Update exam instance
export const updateInstance = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, class_name, location, participants_count, pass_mark, is_active } = req.body;

    // Check if instance exists
    const [existing] = await pool.execute(
      'SELECT id FROM exam_instances WHERE id = ?',
      [id]
    );

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Exam instance not found'
      });
    }

    // Build update query dynamically
    const updates = [];
    const values = [];

    if (name !== undefined) {
      updates.push('name = ?');
      values.push(name);
    }
    if (class_name !== undefined) {
      updates.push('class_name = ?');
      values.push(class_name);
    }
    if (location !== undefined) {
      updates.push('location = ?');
      values.push(location);
    }
    if (participants_count !== undefined) {
      updates.push('participants_count = ?');
      values.push(participants_count);
    }
    if (pass_mark !== undefined) {
      updates.push('pass_mark = ?');
      values.push(pass_mark);
    }
    if (is_active !== undefined) {
      updates.push('is_active = ?');
      values.push(is_active);
    }

    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No fields to update'
      });
    }

    values.push(id);

    await pool.execute(
      `UPDATE exam_instances SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    // Get updated instance
    const [updated] = await pool.execute(
      'SELECT * FROM exam_instances WHERE id = ?',
      [id]
    );

    res.json({
      success: true,
      message: 'Exam instance updated successfully',
      instance: updated[0]
    });
  } catch (error) {
    console.error('Update instance error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating exam instance'
    });
  }
};

// Delete exam instance
export const deleteInstance = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if instance exists
    const [existing] = await pool.execute(
      'SELECT id FROM exam_instances WHERE id = ?',
      [id]
    );

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Exam instance not found'
      });
    }

    // Check if there are active sessions
    const [sessions] = await pool.execute(
      'SELECT COUNT(*) as count FROM exam_sessions WHERE exam_instance_id = ? AND status = "in_progress"',
      [id]
    );

    if (sessions[0].count > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete exam instance with active sessions. Please wait for sessions to complete.'
      });
    }

    await pool.execute('DELETE FROM exam_instances WHERE id = ?', [id]);

    res.json({
      success: true,
      message: 'Exam instance deleted successfully'
    });
  } catch (error) {
    console.error('Delete instance error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting exam instance'
    });
  }
};
