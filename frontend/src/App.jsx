import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Login';
import Register from './components/Register';
import Exam from './pages/Exam';
import Dashboard from './pages/Dashboard';
import ExamInstanceSelection from './pages/ExamInstanceSelection';
import ExamInstancesManagement from './pages/ExamInstancesManagement';
import ViewResult from './pages/ViewResult';
import LayoutTemplate from './components/LayoutTemplate';
import './App.css';

const PrivateRoute = ({ children }) => {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" />;
};

const PublicRoute = ({ children }) => {
  const { token, isAdmin } = useAuth();
  if (token) {
    // Redirect based on user type
    return isAdmin ? <Navigate to="/manage-instances" /> : <Navigate to="/exam-instances" />;
  }
  return children;
};

const AdminRoute = ({ children }) => {
  const { token, isAdmin } = useAuth();
  if (!token) return <Navigate to="/login" />;
  if (!isAdmin) return <Navigate to="/exam-instances" />;
  return children;
};

const RegularRoute = ({ children }) => {
  const { token } = useAuth();
  if (!token) return <Navigate to="/login" />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route 
            path="/login" 
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } 
          />
          <Route 
            path="/register" 
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            } 
          />
          <Route element={<LayoutTemplate />}>
            <Route 
              path="/exam-instances" 
              element={
                <PrivateRoute>
                  <ExamInstanceSelection />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/exam/:instanceId" 
              element={
                <PrivateRoute>
                  <Exam />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/exam-result/:instanceId" 
              element={
                <PrivateRoute>
                  <ViewResult />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/dashboard/:instanceId" 
              element={
                <AdminRoute>
                  <Dashboard />
                </AdminRoute>
              } 
            />
            <Route 
              path="/manage-instances" 
              element={
                <AdminRoute>
                  <ExamInstancesManagement />
                </AdminRoute>
              } 
            />
          </Route>
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
