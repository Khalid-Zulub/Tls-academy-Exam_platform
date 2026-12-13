import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { dashboardAPI, examInstancesAPI } from '../services/api';
import './Dashboard.css';
import ProfileAvatar from '../components/ProfileAvatar';

const Dashboard = () => {
  const { instanceId } = useParams();
  const [instance, setInstance] = useState(null);
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  useEffect(() => {
    if (instanceId) {
      loadInstance();
      loadDashboardData();
      
      // Auto-refresh every 5 seconds
      const interval = setInterval(() => {
        loadDashboardData();
      }, 5000);
      setRefreshInterval(interval);

      return () => {
        if (interval) clearInterval(interval);
      };
    }
  }, [instanceId]);

  const loadInstance = async () => {
    try {
      const response = await examInstancesAPI.getById(instanceId);
      if (response.data.success) {
        setInstance(response.data.instance);
      }
    } catch (error) {
      console.error('Error loading instance:', error);
    }
  };

  const loadDashboardData = async () => {
    try {
      const [statsResponse, usersResponse] = await Promise.all([
        dashboardAPI.getStats(instanceId),
        dashboardAPI.getAllUsers(instanceId)
      ]);

      if (statsResponse.data.success) {
        setStats(statsResponse.data.stats);
      }

      if (usersResponse.data.success) {
        setUsers(usersResponse.data.users);
      }

      setLoading(false);
    } catch (error) {
      console.error('Error loading dashboard:', error);
      setLoading(false);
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

  const getStatusBadge = (status) => {
    switch (status) {
      case 'in_progress':
        return <span className="badge badge-warning">In Progress</span>;
      case 'completed':
        return <span className="badge badge-success">Completed</span>;
      case 'not_started':
        return <span className="badge badge-secondary">Not Started</span>;
      default:
        return <span className="badge badge-secondary">{status}</span>;
    }
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortedUsers = () => {
    if (!sortConfig.key) return users;

    return [...users].sort((a, b) => {
      let aValue, bValue;

      switch (sortConfig.key) {
        case 'id':
          aValue = a.id;
          bValue = b.id;
          break;
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'email':
          aValue = a.email.toLowerCase();
          bValue = b.email.toLowerCase();
          break;
        case 'mobile':
          aValue = a.mobile;
          bValue = b.mobile;
          break;
        case 'status':
          aValue = a.exam.status;
          bValue = b.exam.status;
          break;
        case 'currentQ':
          aValue = a.exam.currentQuestion || 0;
          bValue = b.exam.currentQuestion || 0;
          break;
        case 'answered':
          aValue = a.exam.questionsAnswered || 0;
          bValue = b.exam.questionsAnswered || 0;
          break;
        case 'correct':
          aValue = a.exam.correctAnswers || 0;
          bValue = b.exam.correctAnswers || 0;
          break;
        case 'incorrect':
          aValue = a.exam.incorrectAnswers || 0;
          bValue = b.exam.incorrectAnswers || 0;
          break;
        case 'score':
          aValue = a.exam.correctAnswers || 0;
          bValue = b.exam.correctAnswers || 0;
          break;
        case 'grade':
          aValue = a.exam.grade || 'F';
          bValue = b.exam.grade || 'F';
          break;
        case 'progress':
          aValue = (a.exam.questionsAnswered || 0) / (a.exam.totalQuestions || 1);
          bValue = (b.exam.questionsAnswered || 0) / (b.exam.totalQuestions || 1);
          break;
        default:
          return 0;
      }

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  };

  const SortIcon = ({ columnKey }) => {
    if (sortConfig.key !== columnKey) {
      return <span className="sort-icon">⇅</span>;
    }
    return <span className="sort-icon">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>;
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading dashboard...</div>
      </div>
    );
  }

  if (!instanceId) {
    return (
      <div className="dashboard-container">
        <div className="error">Please select an exam instance from the management page.</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>📊 Exam Dashboard</h1>
          {instance && (
            <div className="instance-info">
              <p className="instance-name">{instance.name}</p>
              <p className="subtitle">{instance.class_name} • {instance.location}</p>
            </div>
          )}
        </div>
        <div className="header-actions">
          <Link to="/manage-instances" className="btn-back">
            ← Back to Instances
          </Link>
          <button className="btn-refresh" onClick={loadDashboardData}>
            🔄 Refresh
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <div className="stat-label">Total Registered</div>
            <div className="stat-value">{stats?.totalUsers || 0}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-content">
            <div className="stat-label">Active Sessions</div>
            <div className="stat-value">{stats?.activeSessions || 0}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <div className="stat-label">Completed Exams</div>
            <div className="stat-value">{stats?.completedExams || 0}</div>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="dashboard-table-container">
        <h2>All Users & Exam Progress</h2>
        <div className="table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th className="sortable" onClick={() => handleSort('id')}>
                  ID <SortIcon columnKey="id" />
                </th>
                <th className="sortable" onClick={() => handleSort('name')}>
                  Name <SortIcon columnKey="name" />
                </th>
                <th className="sortable" onClick={() => handleSort('email')}>
                  Email <SortIcon columnKey="email" />
                </th>
                <th className="sortable" onClick={() => handleSort('mobile')}>
                  Mobile <SortIcon columnKey="mobile" />
                </th>
                <th className="sortable" onClick={() => handleSort('status')}>
                  Status <SortIcon columnKey="status" />
                </th>
                <th className="sortable" onClick={() => handleSort('currentQ')}>
                  Current Q <SortIcon columnKey="currentQ" />
                </th>
                <th className="sortable" onClick={() => handleSort('answered')}>
                  Answered <SortIcon columnKey="answered" />
                </th>
                <th className="sortable" onClick={() => handleSort('correct')}>
                  Correct <SortIcon columnKey="correct" />
                </th>
                <th className="sortable" onClick={() => handleSort('incorrect')}>
                  Incorrect <SortIcon columnKey="incorrect" />
                </th>
                <th className="sortable" onClick={() => handleSort('score')}>
                  Score <SortIcon columnKey="score" />
                </th>
                <th className="sortable" onClick={() => handleSort('grade')}>
                  Grade <SortIcon columnKey="grade" />
                </th>
                <th className="sortable" onClick={() => handleSort('progress')}>
                  Progress <SortIcon columnKey="progress" />
                </th>
              </tr>
            </thead>
            <tbody>
              {getSortedUsers().length === 0 ? (
                <tr>
                  <td colSpan="12" className="no-data">No users found</td>
                </tr>
              ) : (
                getSortedUsers().map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td className="name-cell">
                      <span className="name-with-avatar">
                        <ProfileAvatar name={user.name} image={user.profileImage} size={32} />
                        {user.name}
                      </span>
                    </td>
                    <td>{user.email}</td>
                    <td>{user.mobile}</td>
                    <td>{getStatusBadge(user.exam.status)}</td>
                    <td className="center">
                      {user.exam.currentQuestion > 0 ? user.exam.currentQuestion : '-'}
                    </td>
                    <td className="center">{user.exam.questionsAnswered || 0}</td>
                    <td className="center correct">{user.exam.correctAnswers || 0}</td>
                    <td className="center incorrect">{user.exam.incorrectAnswers || 0}</td>
                    <td className="center">
                      {user.exam.correctAnswers || 0} / {user.exam.totalQuestions || 40}
                    </td>
                    <td className="center">
                      <span 
                        className="grade-badge"
                        style={{ color: getGradeColor(user.exam.grade) }}
                      >
                        {user.exam.grade || '-'}
                      </span>
                    </td>
                    <td>
                      <div className="progress-bar-small">
                        <div 
                          className="progress-fill-small"
                          style={{ 
                            width: `${((user.exam.questionsAnswered || 0) / (user.exam.totalQuestions || 40)) * 100}%` 
                          }}
                        ></div>
                        <span className="progress-text">
                          {(((user.exam.questionsAnswered || 0) / (user.exam.totalQuestions || 40)) * 100).toFixed(0)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
