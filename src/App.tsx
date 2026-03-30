import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/Footer';
import AppRoutes from './routes/AppRoutes';
import StickyCTA from './components/StickyCTA';
import ScrollToTop from './components/ScrollToTop';
import ScrollToTopBtn from './components/ScrollToTopBtn';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="flex-grow">
          <AppRoutes />
        </main>
        <Footer />
        <StickyCTA />
        <ScrollToTopBtn />
      </div>
    </Router>
  );
}

export default App;
