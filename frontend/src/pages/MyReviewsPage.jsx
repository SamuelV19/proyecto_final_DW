import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ReviewTable from '../components/ReviewTable';
import { getMyReviews, deleteReview } from '../services/reviewService';

const MyReviewsPage = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const fetchMyReviews = async () => {
    try {
      setLoading(true);
      const data = await getMyReviews();
      setReviews(data);
    } catch (err) {
      setError('Error al cargar tus reseñas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyReviews();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteReview(id);
      setSuccessMsg('Reseña eliminada correctamente');
      setReviews((prev) => prev.filter((r) => r._id !== id));
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al eliminar');
      setTimeout(() => setError(''), 3000);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container my-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold mb-1">Mis Reseñas</h2>
            <p className="text-muted mb-0">
              {reviews.length} reseña{reviews.length !== 1 ? 's' : ''} tuya{reviews.length !== 1 ? 's' : ''}
            </p>
          </div>
          <Link to="/crear" className="btn btn-primary">
            + Nueva Reseña
          </Link>
        </div>

        {successMsg && (
          <div className="alert alert-success alert-dismissible">
            {successMsg}
            <button type="button" className="btn-close" onClick={() => setSuccessMsg('')} />
          </div>
        )}

        {error && (
          <div className="alert alert-danger alert-dismissible">
            {error}
            <button type="button" className="btn-close" onClick={() => setError('')} />
          </div>
        )}

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status" />
            <p className="mt-2 text-muted">Cargando tus reseñas...</p>
          </div>
        ) : (
          <ReviewTable reviews={reviews} onDelete={handleDelete} showAuthor={false} />
        )}
      </div>
    </>
  );
};

export default MyReviewsPage;
