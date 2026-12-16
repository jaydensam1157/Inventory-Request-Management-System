import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogoutIcon } from './Icons';
import Lights from './Lights';
import Logo from './Logo';
import SantaHat from './SantaHat';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <Lights count={44} />
      <div className="brand">
        <Logo size={36} />
        <span className="brand-name">Inventory Requests</span>
      </div>
      <div className="navbar-actions">
        <ThemeToggle />
        <div className="user-chip">
          <span className="avatar-wrap">
            <span className="avatar">{user.username.charAt(0)}</span>
            <SantaHat size={20} />
          </span>
          <div className="user-meta">
            <span className="user-name">{user.username}</span>
            <span className={`role-pill role-${user.role.toLowerCase()}`}>{user.role}</span>
          </div>
        </div>
        <button type="button" className="btn btn-ghost btn-sm" onClick={handleLogout}>
          <LogoutIcon size={16} />
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
