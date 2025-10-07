import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Movies from './pages/Movies';
import Series from './pages/Series';
import Details from './pages/Details';
import PersonDetails from './pages/PersonDetails';

export default function App() {
  return (
    <Router>
      <div style={{ 
        fontFamily: 'Arial, sans-serif',
        margin: 0,
        padding: 0
      }}>
        <Header />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/series" element={<Series />} />
          <Route path="/details/:type/:id" element={<Details />} />
          <Route path="/person/:id" element={<PersonDetails />} />
        </Routes>
      </div>
    </Router>
  );
}