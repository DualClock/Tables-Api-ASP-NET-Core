import TabletCard from './TabletCard';
import './TabletList.css';

function TabletList({ tablets, loading, error, onDelete }) {
  if (loading) {
    return (
      <div className="tablet-list-loading">
        <div className="skeleton-grid">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="skeleton-card" style={{ animationDelay: `${i * 0.1}s` }}></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container animate-fade-in">
        <div className="error-icon">⚠️</div>
        <h3>Ошибка загрузки</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (!tablets || tablets.length === 0) {
    return (
      <div className="empty-container animate-fade-in">
        <div className="empty-icon">📦</div>
        <h3>Нет планшетов</h3>
        <p>Список планшетов пуст</p>
      </div>
    );
  }

  return (
    <div className="tablet-grid">
      {tablets.map((tablet, index) => (
        <TabletCard
          key={tablet.id}
          tablet={tablet}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TabletList;
