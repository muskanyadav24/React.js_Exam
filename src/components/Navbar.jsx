import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authReducer';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg app-navbar">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <span style={{ fontSize: '1.4rem' }}>🍳</span>
          <span className="navbar-brand-text">RecipeBook</span>
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMain"
          aria-controls="navbarMain"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMain">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {isAuthenticated && (
              <>
                <li className="nav-item">
                  <NavLink
                    id="nav-recipes"
                    className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                    to="/recipes"
                  >
                    🍽️ Recipes
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    id="nav-add"
                    className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                    to="/add-recipe"
                  >
                    ➕ Add Recipe
                  </NavLink>
                </li>
              </>
            )}
          </ul>

          <div className="d-flex align-items-center gap-2">
            {isAuthenticated ? (
              <>
                <span
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.85rem',
                    fontWeight: 500,
                  }}
                >
                  👤 {user?.username}
                </span>
                <button
                  id="btn-logout"
                  className="btn btn-outline-danger btn-sm"
                  onClick={handleLogout}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <NavLink id="nav-login" className="btn btn-primary btn-sm" to="/login">
                Sign In
              </NavLink>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
