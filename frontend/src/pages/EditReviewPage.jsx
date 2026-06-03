import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ReviewForm from '../components/ReviewForm';
import { getAllReviews, updateReview } from '../services/reviewService';

const EditReviewPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchReview = async () => {
      try {
        const reviews = await getAllReviews();
        const found = reviews.find((r) => r._id === id);
        if (!found) {
          setError('Reseña no encontrada');
        } else {
          setReview(found);
        }
      } catch (err) {
        setError('Error al cargar la reseña');
      } finally {
        setFetching(false);
      }
    };

    fetchReview();
  }, [id]);

  const handleSubmit = async (data) => {
    setLoading(true);
    try {
      await updateReview(id, data);
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      const msg = err.response?.data?.message || 'Error al actualizar';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <>
        <Navbar />
        <div className="container my-4 text-center">
          <div className="spinner-border text-primary" role="status" />
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container my-4">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="card shadow-sm border-0 rounded-3">
              <div className="card-body p-4">
                <h3 className="fw-bold mb-1">Editar Reseña</h3>
                <p className="text-muted mb-4">Modifica los detalles de tu reseña</p>

                {success && (
                  <div className="alert alert-success">
                    ✅ Reseña actualizada exitosamente. Redirigiendo...
                  </div>
                )}

                {error && (
                  <div className="alert alert-danger">
                    ❌ {error}
                  </div>
                )}

                {review && !success && (
                  <ReviewForm
                    initialData={review}
                    onSubmit={handleSubmit}
                    loading={loading}
                    submitLabel="Guardar Cambios"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditReviewPage;
