import ChristmasTree from './ChristmasTree';
import Countdown from './Countdown';
import { CheckCircleIcon, PackageIcon, ShieldIcon, ZapIcon } from './Icons';
import Lights from './Lights';
import Logo from './Logo';
import SantaHat from './SantaHat';
import ThemeToggle from './ThemeToggle';

const AuthShell = ({ title, subtitle, children, footer }) => (
  <div className="auth-shell">
    <Lights count={64} />
    <div className="auth-theme">
      <ThemeToggle />
    </div>

    <aside className="auth-hero">
      <div className="hero-brand">
        <Logo size={46} />
        <span>Inventory Requests</span>
      </div>
      <h2>
        Request. Approve. <span className="gradient-text">Track.</span>
      </h2>
      <p className="hero-lead">Happy holidays! Request what you need, get approvals fast and keep every shelf stocked.</p>
      <Countdown />
      <ul className="hero-points">
        <li style={{ '--i': 0 }}>
          <span>
            <PackageIcon size={18} />
          </span>
          Live stock numbers on every item
        </li>
        <li style={{ '--i': 1 }}>
          <span>
            <ShieldIcon size={18} />
          </span>
          Role-based access for staff and admins
        </li>
        <li style={{ '--i': 2 }}>
          <span>
            <ZapIcon size={18} />
          </span>
          Instant approvals, instant updates
        </li>
      </ul>
      <ChristmasTree className="hero-tree" />
      <div className="hero-float hero-float-a">
        <PackageIcon size={20} />
        <div>
          <strong>Laptops</strong>
          <small>24 in stock</small>
        </div>
      </div>
      <div className="hero-float hero-float-b">
        <CheckCircleIcon size={20} />
        <div>
          <strong>Request approved</strong>
          <small>Just now</small>
        </div>
      </div>
      <div className="hero-float hero-float-c">
        <ZapIcon size={20} />
        <div>
          <strong>Stock updated</strong>
          <small>Real time</small>
        </div>
      </div>
    </aside>

    <section className="auth-panel">
      <div className="auth-card">
        <div className="auth-card-head">
          <span className="logo-wrap">
            <Logo size={44} />
            <SantaHat size={26} />
          </span>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        {children}
        {footer && <p className="auth-switch">{footer}</p>}
      </div>
    </section>
  </div>
);

export default AuthShell;
