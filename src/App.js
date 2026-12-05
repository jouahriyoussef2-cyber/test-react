import { Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './Navbar';
import NotFound from './NotFound';
import About from './About';
import ArticlesDetail from './ArticleDetail';
import Articles from './Articles';

function App() {
  return (
    <div className="App">
      <h1> mon application React</h1>
      <p>Mon application est déployée avec Vercel !</p>
      <Navbar />
      <Routes>
        <Route path="/" element={<app />} />
        <Route path="/article" element={<Articles />} />
        <Route path="/article/:id" element={<ArticlesDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;