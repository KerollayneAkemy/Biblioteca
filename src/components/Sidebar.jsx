import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Monitor, BookOpen, User, BookMarked, LogIn, LogOut } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();
  const navigate  = useNavigate();
  const { user, signOut } = useAuth();

  const isReader = location.pathname.startsWith('/leitor');
  const isAuth   = location.pathname === '/login';
  if (isReader || isAuth) return null;

  const navItems = [
    { to: '/',         icon: <Monitor size={18} />,    label: 'Home',    exact: true },
    { to: '/catalogo', icon: <BookOpen size={18} />,   label: 'Catalog' },
    { to: '/library',  icon: <BookMarked size={18} />, label: 'Library', disabled: true },
    { to: '/perfil',   icon: <User size={18} />,       label: 'Profile' },
  ];

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-brand" onClick={() => navigate('/')}>
        <div className="brand-mark"></div>
        <div>
          <h1>Atelier</h1>
          <span>Digital Sanctuary</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        {navItems.map(({ to, icon, label, exact, disabled }) =>
          disabled ? (
            <div key={label} className="nav-item disabled">
              {icon}
              <span>{label}</span>
            </div>
          ) : (
            <NavLink
              key={label}
              to={to}
              end={exact}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
            >
              {icon}
              <span>{label}</span>
            </NavLink>
          )
        )}
      </nav>

      {/* Divider */}
      <div className="sidebar-divider"></div>

      {/* User area / Footer */}
      <div className="sidebar-footer">
        {user ? (
          <>
            {/* Logged in state */}
            <div className="sidebar-user-info">
              <div className="sidebar-user-avatar">
                {user.user_metadata?.full_name
                  ? user.user_metadata.full_name[0].toUpperCase()
                  : user.email[0].toUpperCase()}
              </div>
              <div className="sidebar-user-text">
                <span className="sidebar-user-name">
                  {user.user_metadata?.full_name || 'Reader'}
                </span>
                <span className="sidebar-user-email">{user.email}</span>
              </div>
            </div>
            <button className="sidebar-signout-btn" onClick={handleSignOut}>
              <LogOut size={15} />
              Sign Out
            </button>
          </>
        ) : (
          <>
            {/* Logged out state */}
            <button className="sidebar-login-btn" onClick={() => navigate('/login')}>
              <LogIn size={15} />
              Sign In
            </button>
            <p className="sidebar-cta-label">Continue your journey</p>
            <button className="read-now-btn" onClick={() => navigate('/leitor/1')}>
              Read Now
            </button>
          </>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
