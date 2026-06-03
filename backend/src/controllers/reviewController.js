const {
  getAllReviews,
  getMyReviews,
  createReview,
  updateReview,
  deleteReview,
} = require('../services/reviewService');

const getAll = async (req, res) => {
  try {
    const reviews = await getAllReviews();
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener reseñas' });
  }
};

const getMy = async (req, res) => {
  try {
    const reviews = await getMyReviews(req.user._id);
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener tus reseñas' });
  }
};

const create = async (req, res) => {
  try {
    const { nombreRestaurante, calificacion, fechaVisita, observaciones } = req.body;

    if (!nombreRestaurante || !calificacion || !fechaVisita || !observaciones) {
      return res.status(400).json({ message: 'Todos los campos son obligatorios' });
    }

    const review = await createReview(
      { nombreRestaurante, calificacion, fechaVisita, observaciones },
      req.user._id
    );

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error al crear reseña' });
  }
};

const update = async (req, res) => {
  try {
    const updated = await updateReview(req.review, req.body);
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar reseña' });
  }
};

const remove = async (req, res) => {
  try {
    await deleteReview(req.review);
    res.status(200).json({ message: 'Reseña eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar reseña' });
  }
};

module.exports = { getAll, getMy, create, update, remove };
