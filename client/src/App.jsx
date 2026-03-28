import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navigation from './components/Navbar';
import Home from './pages/Home';
import Books from './pages/Books';
import Users from './pages/Users';
import IssueRecords from './pages/IssueRecords';

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books />} />
          <Route path="/users" element={<Users />} />
          <Route path="/issue" element={<IssueRecords />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
