import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/dashboard">
          🍽️ RestaurantReviews
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/dashboard">
                Todas las Reseñas
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/mis-resenas">
                Mis Reseñas
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/crear">
                + Nueva Reseña
              </Link>
            </li>
          </ul>
          <div className="d-flex align-items-center gap-3">
            <span className="text-light small">
              👤 {user?.nombre || user?.email}
            </span>
            <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
              Cerrar Sesión
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
