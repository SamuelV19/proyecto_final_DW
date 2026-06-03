import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import StarRating from './StarRating';

const ReviewTable = ({ reviews, onDelete, showAuthor = true }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta reseña?')) {
      onDelete(id);
    }
  };

  if (reviews.length === 0) {
    return (
      <div className="alert alert-info text-center">
        No hay reseñas para mostrar.
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover table-bordered align-middle">
        <thead className="table-dark">
          <tr>
            <th>Restaurante</th>
            <th>Calificación</th>
            <th>Fecha de Visita</th>
            <th>Observaciones</th>
            {showAuthor && <th>Autor</th>}
            <th className="text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {reviews.map((review) => {
            const isOwner = user && review.userId?._id === user._id;

            return (
              <tr key={review._id}>
                <td className="fw-semibold">{review.nombreRestaurante}</td>
                <td>
                  <StarRating value={review.calificacion} />
                  <span className="ms-1 text-muted small">({review.calificacion}/5)</span>
                </td>
                <td>{formatDate(review.fechaVisita)}</td>
                <td style={{ maxWidth: '250px' }}>
                  <span
                    className="d-inline-block text-truncate"
                    style={{ maxWidth: '230px' }}
                    title={review.observaciones}
                  >
                    {review.observaciones}
                  </span>
                </td>
                {showAuthor && (
                  <td>
                    <span className="badge bg-secondary">
                      {review.userId?.nombre || review.userId?.email || 'Desconocido'}
                    </span>
                    {isOwner && (
                      <span className="badge bg-success ms-1">Tú</span>
                    )}
                  </td>
                )}
                <td className="text-center">
                  {isOwner ? (
                    <div className="d-flex gap-2 justify-content-center">
                      <button
                        className="btn btn-warning btn-sm"
                        onClick={() => navigate(`/editar/${review._id}`)}
                      >
                        ✏️ Editar
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(review._id)}
                      >
                        🗑️ Eliminar
                      </button>
                    </div>
                  ) : (
                    <span className="text-muted small">—</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ReviewTable;
