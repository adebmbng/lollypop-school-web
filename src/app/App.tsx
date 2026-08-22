import { BrowserRouter, Link } from 'react-router-dom';
import { JourneyHeader } from '@/components/layout/JourneyHeader';
import { Providers } from './providers';
import { RouteFocusManager } from './route-focus';
import { RouteTransition } from './RouteTransition';
import { AppRoutes } from './router';
import './App.css';

const CURRENT_YEAR = new Date().getFullYear();

function App() {
  return (
    <Providers>
      <BrowserRouter>
        <RouteFocusManager />
        <div className="app-shell">
          <a className="skip-link" href="#main">
            Skip to main content
          </a>
          <JourneyHeader />
          <main id="main" className="app-main">
            <div className="container">
              <RouteTransition>
                <AppRoutes />
              </RouteTransition>
            </div>
          </main>
          <footer className="site-footer">
            <div className="container">
              <p>
                © {CURRENT_YEAR} Lollypop Preschool Bandung · Development fixture ·{' '}
                <Link to="/admin">Organizer access</Link>
              </p>
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </Providers>
  );
}

export default App;
