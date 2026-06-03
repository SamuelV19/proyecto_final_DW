import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ReviewForm from '../components/ReviewForm';
import { createReview } from '../services/reviewService';

const CreateReviewPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (data) => {
    setLoading(true);
    try {
      await createReview(data);
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 1500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container my-4">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="card shadow-sm border-0 rounded-3">
              <div className="card-body p-4">
                <h3 className="fw-bold mb-1">Nueva Reseña</h3>
                <p className="text-muted mb-4">Comparte tu experiencia en un restaurante</p>

                {success && (
                  <div className="alert alert-success">
                    ✅ Reseña creada exitosamente. Redirigiendo...
                  </div>
                )}

                <ReviewForm
                  onSubmit={handleSubmit}
                  loading={loading}
                  submitLabel="Crear Reseña"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateReviewPage;
