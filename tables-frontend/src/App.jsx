import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/Home';
import CatalogPage from './pages/Catalog';
import AddTabletPage from './pages/AddTablet';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/add" element={<AddTabletPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
