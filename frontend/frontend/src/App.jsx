import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from './context/AuthContext';
import { homePathFor } from './utils/roles';
import ProtectedRoute from './components/ProtectedRoute';
import PublicOnly from './components/PublicOnly';
import Sleigh from './components/Sleigh';
import Snowfall from './components/Snowfall';
import Login from './pages/Login';
import Register from './pages/Register';
import StaffDashboard from './pages/StaffDashboard';
import AdminDashboard from './pages/AdminDashboard';

const variants = {
  initial: { opacity: 0, y: 32, scale: 0.985 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -24, scale: 0.99 },
};

const Home = () => {
  const { user } = useAuth();
  return <Navigate to={user ? homePathFor(user.role) : '/login'} replace />;
};

const NotFound = () => (
  <div className="notfound">
    <div className="notfound-santa">🎅</div>
    <div className="notfound-code">404</div>
    <h1>Page not found</h1>
    <p>Santa looked everywhere, but this page is not on the list.</p>
    <Link to="/" className="btn btn-primary">
      Go to home
    </Link>
  </div>
);

const App = () => {
  const location = useLocation();

  return (
    <>
      <Snowfall />
      <Sleigh />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <Routes location={location}>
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
        </motion.div>
      </AnimatePresence>
    </>
  );
};

export default App;
