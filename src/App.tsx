import { useState } from 'react';
import Home from './pages/Home';
import Parishes from './pages/Parishes';
import Bible from './pages/Bible';
import Communities from './pages/Communities';
import Events from './pages/Events';
import Contact from './pages/Contact';
import Dashboard from './pages/Dashboard';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigation = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'parishes':
        return <Parishes />;
      case 'bible':
        return <Bible />;
      case 'communities':
        return <Communities />;
      case 'events':
        return <Events />;
      case 'contact':
        return <Contact />;
      case 'dashboard':
        return <Dashboard />;
      default:
        return <Home />;
    }
  };

  const isDashboard = currentPage === 'dashboard';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navigation isAdmin={isDashboard} onNavigate={handleNavigation} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
