import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Learn from './pages/Learn';
import ComponentDetail from './pages/ComponentDetail';
import Builder from './pages/Builder';
import Simulator from './pages/Simulator';
import Quiz from './pages/Quiz';

import { LanguageProvider } from './context/languageContext';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main style={{ minHeight: '100vh' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/learn" element={<Learn />} />
              <Route path="/learn/:id" element={<ComponentDetail />} />
              <Route path="/build" element={<Builder />} />
              <Route path="/simulate" element={<Simulator />} />
              <Route path="/quiz" element={<Quiz />} />
            </Routes>
          </main>
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
