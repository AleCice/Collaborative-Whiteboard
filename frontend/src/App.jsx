import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import WhiteboardRoom from './pages/WhiteboardRoom';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to={`/room/${uuidv4()}`} replace />} />
        <Route path="/room/:roomId" element={<WhiteboardRoom />} />
      </Routes>
    </Router>
  );
}

export default App;
