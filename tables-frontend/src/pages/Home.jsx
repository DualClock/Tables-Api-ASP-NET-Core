import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import TabletList from '../components/TabletList';
import './Home.css';

function HomePage() {
  const [tablets, setTablets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTablets = async () => {
      try {
        const response = await api.get('/tablets');
        setTablets(response.data);
        setError(null);
      } catch (err) {
        setError('Не удалось загрузить данные. Убедитесь, что сервер запущен.');
        console.error('Error fetching tablets:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTablets();
  }, []);

  const featuredTablets = tablets.slice(0, 3);

  return (
    <div className="home-page">
      <section className="hero-section animate-fade-in">
        <div className="hero-content">
          <div className="hero-badge">Добро пожаловать</div>
          <h1 className="hero-title">
            Найдите свой <span className="gradient-text">идеальный</span> планшет
          </h1>
          <p className="hero-subtitle">
            Широкий выбор планшетов от ведущих производителей по лучшим ценам
          </p>
          <div className="hero-actions">
            <Link to="/catalog" className="btn btn-hero-primary">
              <span>🛍️</span> Смотреть каталог
            </Link>
            <Link to="/add" className="btn btn-hero-secondary">
              <span>➕</span> Добавить планшет
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-image animate-float">
            <span>📱</span>
          </div>
          <div className="hero-glow"></div>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-header">
          <h2 className="section-title">Популярные модели</h2>
          <Link to="/catalog" className="view-all">
            Смотреть все <span>→</span>
          </Link>
        </div>
        <TabletList tablets={featuredTablets} loading={loading} error={error} />
      </section>

      <section className="features-section">
        <div className="features-grid">
          <div className="feature-card animate-scale-in" style={{ animationDelay: '0.1s' }}>
            <div className="feature-icon">🚀</div>
            <h3>Быстрая доставка</h3>
            <p>Доставим ваш планшет в течение 1-2 дней</p>
          </div>
          <div className="feature-card animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <div className="feature-icon">🛡️</div>
            <h3>Гарантия качества</h3>
            <p>Все устройства проходят проверку качества</p>
          </div>
          <div className="feature-card animate-scale-in" style={{ animationDelay: '0.3s' }}>
            <div className="feature-icon">💬</div>
            <h3>Поддержка 24/7</h3>
            <p>Наши специалисты всегда на связи</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
