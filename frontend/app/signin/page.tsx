import Link from 'next/link';

export default function SignIn() {
  return (
    <main className="main-container">
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      
      <div className="content-wrapper glass-panel auth-panel">
        <div className="auth-header">
          <Link href="/" className="back-link">← Back to Home</Link>
          <h2 className="hero-title" style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>Welcome Back</h2>
          <p className="hero-subtitle">Sign in to continue your learning journey.</p>
        </div>

        <form className="auth-form" action="#">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" className="form-input" placeholder="you@example.com" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" className="form-input" placeholder="••••••••" required />
          </div>

          <button type="button" className="btn btn-primary btn-large w-full">Sign In</button>
        </form>

        <div className="auth-footer text-center">
          <p className="text-secondary">
            Don't have an account? <Link href="/signup" className="text-link">Sign up</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
