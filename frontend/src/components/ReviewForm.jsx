import { useState } from 'react';

const ReviewForm = ({ initialData = {}, onSubmit, loading, submitLabel = 'Guardar' }) => {
  const [form, setForm] = useState({
    nombreRestaurante: initialData.nombreRestaurante || '',
    calificacion: initialData.calificacion || 5,
    fechaVisita: initialData.fechaVisita
      ? new Date(initialData.fechaVisita).toISOString().split('T')[0]
      : '',
    observaciones: initialData.observaciones || '',
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.nombreRestaurante || !form.calificacion || !form.fechaVisita || !form.observaciones) {
      setError('Todos los campos son obligatorios');
      return;
    }

    try {
      await onSubmit({
        ...form,
        calificacion: Number(form.calificacion),
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Error al guardar la reseña');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <div className="mb-3">
        <label htmlFor="nombreRestaurante" className="form-label fw-semibold">
          Nombre del Restaurante
        </label>
        <input
          type="text"
          className="form-control"
          id="nombreRestaurante"
          name="nombreRestaurante"
          value={form.nombreRestaurante}
          onChange={handleChange}
          placeholder="Ej: La Parrilla del Chef"
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="calificacion" className="form-label fw-semibold">
          Calificación: {form.calificacion} ★
        </label>
        <input
          type="range"
          className="form-range"
          id="calificacion"
          name="calificacion"
          min="1"
          max="5"
          value={form.calificacion}
          onChange={handleChange}
        />
        <div className="d-flex justify-content-between text-muted small">
          <span>1 (Muy malo)</span>
          <span>3 (Regular)</span>
          <span>5 (Excelente)</span>
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="fechaVisita" className="form-label fw-semibold">
          Fecha de Visita
        </label>
        <input
          type="date"
          className="form-control"
          id="fechaVisita"
          name="fechaVisita"
          value={form.fechaVisita}
          onChange={handleChange}
          max={new Date().toISOString().split('T')[0]}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="observaciones" className="form-label fw-semibold">
          Observaciones
        </label>
        <textarea
          className="form-control"
          id="observaciones"
          name="observaciones"
          rows="4"
          value={form.observaciones}
          onChange={handleChange}
          placeholder="Describe tu experiencia en el restaurante..."
          required
        />
      </div>

      <button type="submit" className="btn btn-primary w-100" disabled={loading}>
        {loading ? (
          <>
            <span className="spinner-border spinner-border-sm me-2" />
            Guardando...
          </>
        ) : (
          submitLabel
        )}
      </button>
    </form>
  );
};

export default ReviewForm;
