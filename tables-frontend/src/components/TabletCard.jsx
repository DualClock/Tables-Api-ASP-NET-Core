import { useState } from 'react';
import Tablet3DViewer from './Tablet3D';
import './TabletCard.css';

function TabletCard({ tablet, onDelete }) {
  const [showModal, setShowModal] = useState(false);

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  return (
    <>
      <div className="tablet-card animate-scale-in">
        <div className="tablet-card-3d-preview" onClick={openModal}>
          <div className="tablet-3d-placeholder">
            <span>📱</span>
          </div>
          <div className="tablet-3d-hint">
            <span>🔄</span> 3D Просмотр
          </div>
          <div className="tablet-badge">
            {tablet.inStock ? '✓ В наличии' : 'Нет в наличии'}
          </div>
        </div>
        
        <div className="tablet-card-content">
          <div className="tablet-card-header">
            <h3 className="tablet-model">{tablet.model}</h3>
            <span className="tablet-brand">{tablet.brandName}</span>
          </div>
          
          <div className="tablet-card-price">
            <span className="price-label">Цена:</span>
            <span className="price-value">${tablet.price.toLocaleString()}</span>
          </div>
          
          <div className="tablet-card-actions">
            <button className="btn btn-primary" onClick={openModal}>
              <span>👁️</span> Подробнее
            </button>
            {onDelete && (
              <button 
                className="btn btn-danger"
                onClick={() => onDelete(tablet.id)}
              >
                <span>🗑️</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="tablet-modal-overlay" onClick={closeModal}>
          <div className="tablet-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{tablet.model}</h2>
              <button className="modal-close" onClick={closeModal}>✕</button>
            </div>
            <div className="modal-body">
              <div className="modal-grid">
                <Tablet3DViewer tablet={tablet} />
                <div className="specs-list">
                  <div className="spec-item">
                    <span className="spec-label">Бренд</span>
                    <span className="spec-value">{tablet.brandName}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Модель</span>
                    <span className="spec-value">{tablet.model}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Цена</span>
                    <span className="spec-value">${tablet.price.toLocaleString()}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Наличие</span>
                    <span className="spec-value" style={{ color: tablet.inStock ? 'var(--success)' : 'var(--error)' }}>
                      {tablet.inStock ? '✓ В наличии' : '✕ Нет в наличии'}
                    </span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">ID</span>
                    <span className="spec-value">#{tablet.id}</span>
                  </div>
                  <button className="btn btn-primary" style={{ marginTop: 'auto' }}>
                    <span>🛒</span> Добавить в корзину
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default TabletCard;
