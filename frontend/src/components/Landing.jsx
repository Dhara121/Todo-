import { Link } from 'react-router-dom';

function Landing() {
  return (
    <div className="landing">
      <nav className="landing-nav">
        <div className="nav-container">
          <h1 className="logo">
            <span className="logo-icon">✓</span> TaskFlow
          </h1>
          <div className="nav-buttons">
            <Link to="/login" className="btn-login">Login</Link>
            <Link to="/register" className="btn-get-started">Get Started</Link>
          </div>
        </div>
      </nav>

      <main className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Organize your tasks with <span className="gradient-text">beautiful boards</span>
          </h1>
          <p className="hero-description">
            A simple, elegant way to manage your to-dos. Create boards for different areas of your life and stay on top of everything that matters.
          </p>
          <Link to="/register" className="btn-start-free">
            Start Free →
          </Link>
        </div>

        <div className="hero-image">
          <div className="demo-board">
            <div className="demo-board-header">
              <span className="demo-icon">💼</span> Work Tasks
            </div>
            <div className="demo-task">
              <input type="checkbox" checked readOnly />
              <span>Complete project proposal</span>
            </div>
            <div className="demo-task">
              <input type="checkbox" readOnly />
              <span>Review team updates</span>
            </div>
            <div className="demo-task">
              <input type="checkbox" readOnly />
              <span>Prepare presentation</span>
            </div>
          </div>

          <div className="demo-board demo-board-2">
            <div className="demo-board-header">
              <span className="demo-icon">🏠</span> Personal
            </div>
            <div className="demo-task">
              <input type="checkbox" readOnly />
              <span>Buy groceries</span>
            </div>
            <div className="demo-task">
              <input type="checkbox" checked readOnly />
              <span>Call mom</span>
            </div>
          </div>
        </div>
      </main>

      <section className="features">
        <div className="feature">
          <div className="feature-icon">📋</div>
          <h3>Multiple Boards</h3>
          <p>Organize tasks into different boards for work, home, and projects</p>
        </div>
        <div className="feature">
          <div className="feature-icon">✨</div>
          <h3>Simple & Clean</h3>
          <p>Beautiful, distraction-free interface to keep you focused</p>
        </div>
        <div className="feature">
          <div className="feature-icon">🔒</div>
          <h3>Secure & Private</h3>
          <p>Your data is encrypted and only accessible by you</p>
        </div>
      </section>
    </div>
  );
}

export default Landing;