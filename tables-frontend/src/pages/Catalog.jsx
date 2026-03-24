import { useEffect, useState } from 'react';
import api from '../api/axios';
import TabletList from '../components/TabletList';
import './Catalog.css';

function CatalogPage() {
  const [tablets, setTablets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');

  useEffect(() => {
    fetchTablets();
  }, []);

  const fetchTablets = async () => {
    try {
      const response = await api.get('/tablets');
      setTablets(response.data);
      setError(null);
    } catch (err) {
      setError('Не удалось загрузить каталог. Проверьте подключение к серверу.');
      console.error('Error fetching tablets:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Вы уверены, что хотите удалить этот планшет?')) {
      try {
        await api.delete(`/tablets/${id}`);
        setTablets(tablets.filter(t => t.id !== id));
      } catch (err) {
        alert('Ошибка при удалении');
        console.error('Error deleting tablet:', err);
      }
    }
  };

  const filteredTablets = tablets
    .filter(tablet => 
      tablet.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tablet.brandName.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.model.localeCompare(b.model);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        default:
          return 0;
      }
    });

  return (
    <div className="catalog-page animate-fade-in">
      <div className="catalog-header">
        <div>
          <h1 className="page-title">Каталог планшетов</h1>
          <p className="page-subtitle">
            Найдено {filteredTablets.length} {filteredTablets.length === 1 ? 'устройство' : 'устройств'}
          </p>
        </div>
        
        <div className="catalog-controls">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Поиск по названию или бренду..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="name">По названию</option>
            <option value="price-low">Сначала дешевые</option>
            <option value="price-high">Сначала дорогие</option>
          </select>
        </div>
      </div>

      <TabletList 
        tablets={filteredTablets} 
        loading={loading} 
        error={error}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default CatalogPage;
