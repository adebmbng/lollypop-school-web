import { BrowserRouter, NavLink } from 'react-router-dom';
import { Providers } from './providers';
import { RouteFocusManager } from './route-focus';
import { AppRoutes } from './router';
import './App.css';

const NAV_ITEMS = [
  { to: '/', label: 'Event', end: true },
  { to: '/schedule', label: 'Schedule' },
  { to: '/venue', label: 'Venue' },
];

const CURRENT_YEAR = new Date().getFullYear();

function App() {
  return (
    <Providers>
      <BrowserRouter>
        <RouteFocusManager />
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <header className="site-header">
          <div className="container">
            <div className="header-inner">
              <NavLink to="/" end={true} className="brand">
                <span className="eyebrow">Lollypop School · Kindergarten Graduation</span>
                <span className="brand-title">The Journey to Tomorrow</span>
              </NavLink>
              <nav aria-label="Primary" className="nav">
                <ul className="nav-list">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.end}
                        className={({ isActive }) =>
                          ['nav-link', isActive ? 'nav-link--active' : ''].filter(Boolean).join(' ')
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </header>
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
