import './App.css';

const CURRENT_YEAR = new Date().getFullYear();

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <header className="site-header">
        <p className="eyebrow">Lollypop School · Kindergarten Graduation</p>
        <h1>The Journey to Tomorrow</h1>
      </header>
      <main id="main" className="app-main">
        <p className="app-lead">Every big dream begins with one tiny step.</p>
        <p className="app-muted">The event experience is being prepared.</p>
      </main>
      <footer className="site-footer">
        <p>© {CURRENT_YEAR} Lollypop School · Fictional fixture content</p>
      </footer>
    </>
  );
}

export default App;
