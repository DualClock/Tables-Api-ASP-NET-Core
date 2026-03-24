import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, PresentationControls, Html } from '@react-three/drei';
import { Suspense, useState } from 'react';
import { useGLTF } from '@react-three/drei';
import './Tablet3D.css';

// Заглушка - процедурная 3D модель планшета
function TabletModel({ color = "#1a1a2e", scale = 1 }) {
  return (
    <group scale={scale}>
      {/* Корпус планшета */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.2, 3, 0.08]} />
        <meshStandardMaterial 
          color={color} 
          metalness={0.8} 
          roughness={0.2}
          envMapIntensity={1}
        />
      </mesh>
      
      {/* Экран */}
      <mesh position={[0, 0, 0.041]}>
        <boxGeometry args={[2, 2.8, 0.02]} />
        <meshStandardMaterial 
          color="#0a0a0f" 
          metalness={0.9} 
          roughness={0.1}
        />
      </mesh>
      
      {/* Блик на экране */}
      <mesh position={[0.3, 0.5, 0.05]} rotation={[0, 0, -0.3]}>
        <planeGeometry args={[0.8, 0.3]} />
        <meshStandardMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.1}
        />
      </mesh>
      
      {/* Кнопка домой */}
      <mesh position={[0, -1.2, 0.045]}>
        <circleGeometry args={[0.08, 32]} />
        <meshStandardMaterial color="#333" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Камера */}
      <mesh position={[0, 1.35, 0.045]}>
        <circleGeometry args={[0.05, 32]} />
        <meshStandardMaterial color="#111" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

// iPad Pro модель
function IpadProModel({ color = "#e8e8ed" }) {
  return (
    <group>
      <TabletModel color={color} scale={1.2} />
    </group>
  );
}

// Samsung Galaxy Tab
function SamsungTabModel({ color = "#1a1a2e" }) {
  return (
    <group>
      <TabletModel color={color} scale={1.1} />
    </group>
  );
}

// Xiaomi Pad
function XiaomiPadModel({ color = "#2d5a3f" }) {
  return (
    <group>
      <TabletModel color={color} scale={1.05} />
    </group>
  );
}

// Компонент для загрузки GLTF модели (если есть файл)
function GltfModel({ url, scale = 1, rotation = [0, 0, 0] }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={scale} rotation={rotation} />;
}

// Основная 3D сцена
function Tablet3DScene({ tablet, color }) {
  const getModel = () => {
    const brand = tablet?.brandName?.toLowerCase() || '';
    const model = tablet?.model?.toLowerCase() || '';
    
    if (brand.includes('apple') || model.includes('ipad')) {
      return <IpadProModel color={color} />;
    } else if (brand.includes('samsung')) {
      return <SamsungTabModel color={color} />;
    } else if (brand.includes('xiaomi')) {
      return <XiaomiPadModel color={color} />;
    }
    return <TabletModel color={color} />;
  };

  return (
    <Canvas shadows camera={{ position: [0, 0, 6], fov: 50 }}>
      <Suspense fallback={null}>
        <PresentationControls
          global
          rotation={[0, 0, 0]}
          polar={[-Math.PI / 4, Math.PI / 4]}
          azimuth={[-Math.PI / 4, Math.PI / 4]}
          config={{ mass: 2, tension: 500 }}
          snap={{ mass: 4, tension: 1500 }}
        >
          <Stage environment="city" intensity={0.6} contactShadow={false}>
            {getModel()}
          </Stage>
        </PresentationControls>
      </Suspense>
      <OrbitControls 
        makeDefault
        minPolarAngle={0}
        maxPolarAngle={Math.PI}
        enableZoom={true}
        enablePan={false}
        zoomSpeed={0.5}
        rotateSpeed={0.8}
      />
    </Canvas>
  );
}

// Компонент просмотра планшета
export function Tablet3DViewer({ tablet }) {
  const [selectedColor, setSelectedColor] = useState('#1a1a2e');
  
  const colors = [
    { name: 'Midnight', value: '#1a1a2e' },
    { name: 'Silver', value: '#e8e8ed' },
    { name: 'Space Gray', value: '#4a4a5c' },
    { name: 'Gold', value: '#d4af37' },
    { name: 'Rose Gold', value: '#b76e79' },
    { name: 'Green', value: '#2d5a3f' },
  ];

  return (
    <div className="tablet-3d-viewer">
      <div className="canvas-container">
        <Tablet3DScene tablet={tablet} color={selectedColor} />
      </div>
      
      <div className="controls-panel">
        <p className="controls-hint">🖱️ Тяните для вращения • Scroll для зума</p>
        
        <div className="color-picker">
          <span className="color-label">Цвет:</span>
          <div className="color-options">
            {colors.map((c) => (
              <button
                key={c.value}
                className={`color-btn ${selectedColor === c.value ? 'active' : ''}`}
                style={{ backgroundColor: c.value }}
                onClick={() => setSelectedColor(c.value)}
                title={c.name}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Прелоадер для моделей
function ViewerLoader() {
  return (
    <div className="viewer-loader">
      <div className="loader-spinner"></div>
      <p>Загрузка 3D модели...</p>
    </div>
  );
}

export default Tablet3DViewer;
