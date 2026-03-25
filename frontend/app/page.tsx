import Link from 'next/link';

export default function Home() {
  return (
    <main className="main-container">
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      
      <div className="content-wrapper glass-panel">
        <header className="header">
          <div className="logo-container">
            <span className="logo-icon">✨</span>
            <h1 className="logo-text">Online Quiz System</h1>
          </div>
          <nav className="nav-actions">
            <Link href="/signin" className="btn btn-ghost" style={{ backgroundColor: '#3b82f6', color: 'white' }}>Sign In</Link>
            <Link href="/signup" className="btn btn-primary">Sign Up</Link>
          </nav>
        </header>

        <section className="hero">
          <h2 className="hero-title">
            Test Your Knowledge. <br/>
            <span className="gradient-text">Master Your Skills.</span>
          </h2>
          <p className="hero-subtitle">
            Join thousands of learners challenging themselves daily with our premium interactive quizzes. Elevate your learning experience today.
          </p>
          
          <div className="cta-container">
            <Link href="/signup" className="btn btn-primary btn-large">Get Started Now</Link>
            <Link href="#features" className="btn btn-secondary btn-large">Explore Features</Link>
          </div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <h3>500+</h3>
            <p>Topics Covered</p>
          </div>
          <div className="stat-card">
            <h3>10k+</h3>
            <p>Active Users</p>
          </div>
          <div className="stat-card">
            <h3>5M+</h3>
            <p>Questions Answered</p>
          </div>
        </section>
      </div>
    </main>
  );
}
