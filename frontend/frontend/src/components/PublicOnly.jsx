import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { homePathFor } from '../utils/roles';

const PublicOnly = ({ children }) => {
  const { user } = useAuth();
  return user ? <Navigate to={homePathFor(user.role)} replace /> : children;
};

export default PublicOnly;
