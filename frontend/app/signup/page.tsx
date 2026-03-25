import Link from 'next/link';

export default function SignUp() {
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
          <h2 className="hero-title" style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>Create Account</h2>
          <p className="hero-subtitle">Join us and start mastering your skills today.</p>
        </div>

        <form className="auth-form" action="#">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input type="text" id="name" className="form-input" placeholder="John Doe" required />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" className="form-input" placeholder="you@example.com" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" className="form-input" placeholder="••••••••" required />
          </div>

          <button type="button" className="btn btn-primary btn-large w-full">Sign Up</button>
        </form>

        <div className="auth-footer text-center">
          <p className="text-secondary">
            Already have an account? <Link href="/signin" className="text-link">Sign in</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
