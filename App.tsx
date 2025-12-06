import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './components/Home';
import { AdLandingPage } from './components/AdLandingPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/offer" element={<AdLandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;