import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './AdminMenu.css';

const AdminMenu = () => {
  const { logout, user } = useAuth();
  const location = useLocation();

  return (
    <div className="admin-menu">
      <div className="admin-header">
        <div className="admin-info">
          <span className="admin-badge">👑 Admin</span>
          <span className="admin-name">{user?.name}</span>
        </div>
        <button className="btn-logout" onClick={logout}>
          Logout
        </button>
      </div>

      <div className="admin-options">
        <Link 
          to="/exam-instances" 
          className={`admin-option ${location.pathname.startsWith('/exam-instances') || location.pathname.startsWith('/exam/') ? 'active' : ''}`}
        >
          <span className="option-icon">📝</span>
          <span className="option-text">Take Exam</span>
        </Link>

        <Link 
          to="/manage-instances" 
          className={`admin-option ${location.pathname.startsWith('/manage-instances') ? 'active' : ''}`}
        >
          <span className="option-icon">📋</span>
          <span className="option-text">Manage Instances</span>
        </Link>
      </div>
    </div>
  );
};

export default AdminMenu;
