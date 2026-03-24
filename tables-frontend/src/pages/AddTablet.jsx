import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import './AddTablet.css';

function AddTabletPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    model: '',
    price: '',
    brandId: '1',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const data = {
        model: formData.model,
        price: parseFloat(formData.price),
        brandId: parseInt(formData.brandId),
      };

      await api.post('/tablets', data);
      setSuccess(true);
      
      setTimeout(() => {
        navigate('/catalog');
      }, 2000);
    } catch (err) {
      setError('Ошибка при добавлении планшета. Проверьте данные и попробуйте снова.');
      console.error('Error creating tablet:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-tablet-page animate-fade-in">
      <div className="form-container">
        <div className="form-header">
          <div className="form-icon">📱</div>
          <h1 className="form-title">Добавить планшет</h1>
          <p className="form-subtitle">Заполните информацию о новом устройстве</p>
        </div>

        {success && (
          <div className="success-message animate-scale-in">
            <span className="success-icon">✓</span>
            <p>Планшет успешно добавлен!</p>
            <span className="success-redirect">Перенаправление...</span>
          </div>
        )}

        {!success && (
          <form onSubmit={handleSubmit} className="tablet-form">
            {error && (
              <div className="error-message">
                <span>⚠️</span> {error}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="model" className="form-label">
                <span className="label-icon">📝</span>
                Модель устройства
              </label>
              <input
                type="text"
                id="model"
                name="model"
                value={formData.model}
                onChange={handleChange}
                placeholder="Например: iPad Pro 12.9"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="price" className="form-label">
                <span className="label-icon">💰</span>
                Цена ($)
              </label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Например: 999"
                min="0"
                step="0.01"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="brandId" className="form-label">
                <span className="label-icon">🏷️</span>
                Бренд
              </label>
              <select
                id="brandId"
                name="brandId"
                value={formData.brandId}
                onChange={handleChange}
                className="form-select"
              >
                <option value="1">Apple</option>
                <option value="2">Samsung</option>
                <option value="3">Xiaomi</option>
                <option value="4">Huawei</option>
                <option value="5">Lenovo</option>
              </select>
            </div>

            <div className="form-actions">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="btn btn-cancel"
                disabled={loading}
              >
                Отмена
              </button>
              <button
                type="submit"
                className="btn btn-submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Добавление...
                  </>
                ) : (
                  <>
                    <span>✓</span>
                    Добавить планшет
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default AddTabletPage;
