import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { homePathFor } from '../utils/roles';
import { isValidEmail } from '../utils/validation';
import AuthShell from '../components/AuthShell';
import { MailIcon } from '../components/Icons';
import Notice from '../components/Notice';
import TextField, { PasswordField } from '../components/TextField';
import { useToast } from '../components/Toast';
import { celebrate } from '../effects';

const Login = () => {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Email and password are required');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Enter a valid email address');
      return;
    }

    setSubmitting(true);
    try {
      const user = await login({ email: email.trim(), password });
      toast.success(`Ho ho ho! Welcome back, ${user.username} 🎄`);
      celebrate();
      navigate(homePathFor(user.role), { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Login"
      subtitle="Welcome back. Sign in to continue."
      footer={
        <>
          New here? <Link to="/register">Register</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate>
        <Notice type="success">{location.state ? location.state.message : ''}</Notice>
        <Notice type="error">{error}</Notice>
        <TextField
          id="login-email"
          name="email"
          type="email"
          label="Email"
          autoComplete="email"
          icon={<MailIcon size={18} />}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <PasswordField
          id="login-password"
          name="password"
          label="Password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={submitting}>
          {submitting ? (
            <>
              <span className="spinner" />
              Logging in...
            </>
          ) : (
            'Login'
          )}
        </button>
      </form>
    </AuthShell>
  );
};

export default Login;
