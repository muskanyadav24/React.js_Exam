import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../store/authReducer';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

  const [form, setForm] = useState({ username: '', password: '' });
  const [touched, setTouched] = useState({});

  React.useEffect(() => {
    if (isAuthenticated) navigate('/recipes', { replace: true });
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ username: true, password: true });
    if (!form.username || !form.password) return;

    dispatch(login(form.username, form.password));
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-icon">🔐</div>

        <h1 className="auth-title">Welcome Back</h1>
        <p className="auth-subtitle">Sign in to manage your recipe collection</p>


        {error && (
          <div className="custom-alert mb-3" role="alert">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="login-username" className="form-label">Username</label>
            <input
              id="login-username"
              type="text"
              name="username"
              className={`form-control ${
                touched.username && !form.username ? 'is-invalid' : ''
              }`}
              placeholder="Enter username"
              value={form.username}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="username"
            />
            <div className="invalid-feedback">Username is required.</div>
          </div>

          <div className="mb-4">
            <label htmlFor="login-password" className="form-label">Password</label>
            <input
              id="login-password"
              type="password"
              name="password"
              className={`form-control ${
                touched.password && !form.password ? 'is-invalid' : ''
              }`}
              placeholder="Enter password"
              value={form.password}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="current-password"
            />
            <div className="invalid-feedback">Password is required.</div>
          </div>

          <button
            id="btn-login"
            type="submit"
            className="btn btn-primary w-100"
            disabled={loading}
            style={{ padding: '0.7rem' }}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Signing in…
              </>
            ) : (
              '🔑 Sign In'
            )}
          </button>
        </form>

        <p className="auth-switch-text">
          Don't have an account?{' '}
          <span
            id="goto-register"
            className="auth-switch-link"
            onClick={() => navigate('/register')}
          >
            Create Account
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
