import { Link } from 'react-router-dom';
import { Music, Mail, Lock, ArrowRight } from 'lucide-react';
import './Login.css';

const Login = () => {
  return (
    <div className="login-page">
      <div className="login-container glass">
        <div className="login-header">
          <Link to="/" className="logo">
            <Music className="logo-icon" />
            <span>Suno Money Lab</span>
          </Link>
          <h2>Welcome Back</h2>
          <p>Login to continue your learning journey.</p>
        </div>

        <form className="login-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label><Mail size={16} /> Email Address</label>
            <input type="email" placeholder="name@example.com" required />
          </div>
          <div className="form-group">
            <label><Lock size={16} /> Password</label>
            <input type="password" placeholder="••••••••" required />
          </div>
          <div className="form-actions">
            <label className="remember-me">
              <input type="checkbox" /> Remember me
            </label>
            <a href="#" className="forgot-password">Forgot password?</a>
          </div>
          <button type="submit" className="btn btn-primary login-btn">
            Login <ArrowRight size={18} />
          </button>
        </form>

        <div className="login-footer">
          <p>Don't have an account? <Link to="/pricing" className="text-gold">Join the Academy</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
