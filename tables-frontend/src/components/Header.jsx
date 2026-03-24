import { Link, useLocation } from 'react-router-dom';
import './Header.css';

function Header() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="header animate-fade-in-down">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">📱</span>
          <span className="logo-text">TabletStore</span>
        </Link>
        
        <nav className="nav">
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
          >
            <span className="nav-icon">🏠</span>
            Главная
          </Link>
          <Link 
            to="/catalog" 
            className={`nav-link ${isActive('/catalog') ? 'active' : ''}`}
          >
            <span className="nav-icon">🛍️</span>
            Каталог
          </Link>
          <Link 
            to="/add" 
            className={`nav-link ${isActive('/add') ? 'active' : ''}`}
          >
            <span className="nav-icon">➕</span>
            Добавить
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
