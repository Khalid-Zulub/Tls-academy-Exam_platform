import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './SidebarMenu.css';

const SidebarMenu = () => {
  const { isAdmin } = useAuth();
  const location = useLocation();

  return (
    <div className="sidebar-menu">
      <nav className="sidebar-nav">
        {/* Take Exam - Available for all users */}
        <Link
          to="/exam-instances"
          className={`sidebar-item ${
            location.pathname.startsWith('/exam-instances') || 
            location.pathname.startsWith('/exam/') 
              ? 'active' 
              : ''
          }`}
        >
          <span className="sidebar-icon">📝</span>
          <span className="sidebar-text">Take Exam</span>
        </Link>

        {/* Admin-only menus */}
        {isAdmin && (
          <>
            <Link
              to="/manage-instances"
              className={`sidebar-item ${
                location.pathname.startsWith('/manage-instances') ? 'active' : ''
              }`}
            >
              <span className="sidebar-icon">📋</span>
              <span className="sidebar-text">Manage Instances</span>
            </Link>
          </>
        )}
      </nav>
    </div>
  );
};

export default SidebarMenu;
