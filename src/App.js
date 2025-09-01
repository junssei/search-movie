import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import Movie from './components/MovieView';
import './App.css';

function App() {
  return (
    <div style={{ maxWidth: '500px', margin: '50px auto', fontFamily: 'Arial' }}>
      <nav>
        <Link to="/">Home</Link> |{' '}
      </nav>
      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile/:id" element={<Movie />} />
      </Routes>
    </div>
  );
}

export default App;
