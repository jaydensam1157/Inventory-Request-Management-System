import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { isValidEmail, passwordStrength } from '../utils/validation';
import AuthShell from '../components/AuthShell';
import { MailIcon, UserIcon } from '../components/Icons';
import Notice from '../components/Notice';
import TextField, { PasswordField } from '../components/TextField';
import { useToast } from '../components/Toast';

const Register = () => {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const strength = passwordStrength(form.password);
  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!form.username.trim() || !form.email.trim() || !form.password) {
      setError('All fields are required');
      return;
    }
    if (!isValidEmail(form.email)) {
      setError('Enter a valid email address');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setSubmitting(true);
    try {
      await register({ username: form.username.trim(), email: form.email.trim(), password: form.password });
      toast.success('Account created. You can log in now 🎁');
      navigate('/login', { replace: true, state: { message: 'Registration successful. Please log in.' } });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Register"
      subtitle="Create your staff account."
      footer={
        <>
          Already have an account? <Link to="/login">Login</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate>
        <Notice type="error">{error}</Notice>
        <TextField
          id="register-username"
          name="username"
          type="text"
          label="Username"
          autoComplete="username"
          icon={<UserIcon size={18} />}
          value={form.username}
          onChange={update('username')}
        />
        <TextField
          id="register-email"
          name="email"
          type="email"
          label="Email"
          autoComplete="email"
          icon={<MailIcon size={18} />}
          value={form.email}
          onChange={update('email')}
        />
        <PasswordField
          id="register-password"
          name="password"
          label="Password"
          autoComplete="new-password"
          value={form.password}
          onChange={update('password')}
        />
        {form.password && (
          <div className="strength" data-score={strength.score}>
            <span />
            <span />
            <span />
            <span />
            <em>{strength.label}</em>
          </div>
        )}
        <PasswordField
          id="register-confirm"
          name="confirmPassword"
          label="Confirm Password"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={update('confirmPassword')}
        />
        <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={submitting}>
          {submitting ? (
            <>
              <span className="spinner" />
              Registering...
            </>
          ) : (
            'Register'
          )}
        </button>
      </form>
    </AuthShell>
  );
};

export default Register;
