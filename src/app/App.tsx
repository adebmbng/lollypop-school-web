import { BrowserRouter } from 'react-router-dom';
import { JourneyHeader } from '@/components/layout/JourneyHeader';
import { Providers } from './providers';
import { RouteFocusManager } from './route-focus';
import { AppRoutes } from './router';
import './App.css';

const CURRENT_YEAR = new Date().getFullYear();

function App() {
  return (
    <Providers>
      <BrowserRouter>
        <RouteFocusManager />
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <JourneyHeader />
        <main id="main" className="app-main">
          <div className="container">
            <AppRoutes />
          </div>
        </main>
        <footer className="site-footer">
          <div className="container">
            <p>© {CURRENT_YEAR} Lollypop School · Fictional fixture content</p>
          </div>
        </footer>
      </BrowserRouter>
    </Providers>
  );
}

export default App;
