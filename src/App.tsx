import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FileProvider } from './context/FileContext';
import { Header } from './components/layout/Header';
import { Dashboard } from './pages/Dashboard';
import { ConvertPage } from './pages/ConvertPage';
import { PDFCombinePage } from './pages/PDFCombinePage';
import { ImageToolsPage } from './pages/ImageToolsPage';
import { CompressPage } from './pages/CompressPage';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <BrowserRouter>
      <FileProvider>
        <div className="min-h-screen bg-gray-50">
          <Header
            onMenuToggle={() => setIsMenuOpen(!isMenuOpen)}
            isMenuOpen={isMenuOpen}
          />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/convert" element={<ConvertPage />} />
            <Route path="/compress" element={<CompressPage />} />
            <Route path="/pdf-tools/combine" element={<PDFCombinePage />} />
            <Route path="/pdf-tools" element={<PDFCombinePage />} />
            <Route path="/image-tools" element={<ImageToolsPage />} />
          </Routes>
        </div>
      </FileProvider>
    </BrowserRouter>
  );
}

export default App;
