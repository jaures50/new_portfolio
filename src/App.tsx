import { Navigate, Route, Routes } from 'react-router-dom';
import About from './components/About';
import Contact from './components/Contact';
import Hero from './components/Hero';
import Layout from './components/Layout';
import Portfolio from './components/Portfolio';
import Resume from './components/Resume';
import Services from './components/Services';

const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Hero />} />
      <Route path="about" element={<About />} />
      <Route path="projects" element={<Portfolio />} />
      <Route path="resume" element={<Resume />} />
      <Route path="services" element={<Services />} />
      <Route path="contact" element={<Contact />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
  </Routes>
);

export default App;
