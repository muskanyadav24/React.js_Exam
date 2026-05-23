import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);

  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' });
  const [touched, setTouched] = useState({});
  const [regError, setRegError] = useState('');
  const [success, setSuccess] = useState(false);

  React.useEffect(() => {
    if (isAuthenticated) navigate('/recipes', { replace: true });
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setRegError('');
  };

  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  const getErrors = () => {
    const errors = {};
    if (!form.username) errors.username = 'Username is required.';
    if (!form.email) errors.email = 'Email is required.';
    if (!form.password) errors.password = 'Password is required.';
    if (!form.confirm) errors.confirm = 'Please confirm your password.';
    else if (form.confirm !== form.password) errors.confirm = 'Passwords do not match.';
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ username: true, email: true, password: true, confirm: true });
    const errors = getErrors();
    if (Object.keys(errors).length > 0) return;

    const existing = JSON.parse(localStorage.getItem('registered_users') || '[]');
    const alreadyExists = existing.find((u) => u.username === form.username);
    if (alreadyExists) {
      setRegError('Username already taken. Please choose another.');
      return;
    }

    const newUser = { username: form.username, email: form.email, password: form.password };
    localStorage.setItem('registered_users', JSON.stringify([...existing, newUser]));

    setSuccess(true);
    setTimeout(() => {
      navigate('/login');
    }, 1000);
  };

  const errors = getErrors();

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-icon">📝</div>
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-subtitle">Join RecipeBook and start sharing your recipes</p>

        {success && (
          <div className="custom-alert-success mb-3" role="alert">
            ✅ Account created! Redirecting to login…
          </div>
        )}

        {regError && (
          <div className="custom-alert mb-3" role="alert">
            ⚠️ {regError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="reg-username" className="form-label">Username</label>
            <input
              id="reg-username"
              type="text"
              name="username"
              className={`form-control ${touched.username && errors.username ? 'is-invalid' : ''}`}
              placeholder="Choose a username"
              value={form.username}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="username"
            />
            <div className="invalid-feedback">{errors.username}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="reg-email" className="form-label">Email Address</label>
            <input
              id="reg-email"
              type="email"
              name="email"
              className={`form-control ${touched.email && errors.email ? 'is-invalid' : ''}`}
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="email"
            />
            <div className="invalid-feedback">{errors.email}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="reg-password" className="form-label">Password</label>
            <input
              id="reg-password"
              type="password"
              name="password"
              className={`form-control ${touched.password && errors.password ? 'is-invalid' : ''}`}
              placeholder="Create a password"
              value={form.password}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="new-password"
            />
            <div className="invalid-feedback">{errors.password}</div>
          </div>

          <div className="mb-4">
            <label htmlFor="reg-confirm" className="form-label">Confirm Password</label>
            <input
              id="reg-confirm"
              type="password"
              name="confirm"
              className={`form-control ${touched.confirm && errors.confirm ? 'is-invalid' : ''}`}
              placeholder="Re-enter your password"
              value={form.confirm}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="new-password"
            />
            <div className="invalid-feedback">{errors.confirm}</div>
          </div>

          <button
            id="btn-register"
            type="submit"
            className="btn btn-primary w-100"
            disabled={success}
            style={{ padding: '0.7rem' }}
          >
            {success ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Redirecting to Login…
              </>
            ) : (
              '🚀 Create Account'
            )}
          </button>
        </form>

        <p className="auth-switch-text">
          Already have an account?{' '}
          <span
            id="goto-login"
            className="auth-switch-link"
            onClick={() => navigate('/login')}
          >
            Sign In
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;
