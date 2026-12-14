import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { homePathFor } from './utils/roles';
import ProtectedRoute from './components/ProtectedRoute';
import PublicOnly from './components/PublicOnly';
import Login from './pages/Login';
import Register from './pages/Register';
import StaffDashboard from './pages/StaffDashboard';
import AdminDashboard from './pages/AdminDashboard';

const Home = () => {
  const { user } = useAuth();
  return <Navigate to={user ? homePathFor(user.role) : '/login'} replace />;
};

const NotFound = () => (
  <div className="auth-page">
    <div className="card auth-card">
      <h1>Page not found</h1>
      <Link to="/">Go to home</Link>
    </div>
  </div>
);

const App = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route
      path="/login"
      element={
        <PublicOnly>
          <Login />
        </PublicOnly>
      }
    />
    <Route
      path="/register"
      element={
        <PublicOnly>
          <Register />
        </PublicOnly>
      }
    />
    <Route
      path="/staff"
      element={
        <ProtectedRoute roles={['STAFF']}>
          <StaffDashboard />
        </ProtectedRoute>
      }
    />
    <Route
      path="/admin"
      element={
        <ProtectedRoute roles={['ADMIN']}>
          <AdminDashboard />
        </ProtectedRoute>
      }
    />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default App;
