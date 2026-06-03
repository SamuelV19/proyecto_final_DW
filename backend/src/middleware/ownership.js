const Review = require('../models/Review');

const ownershipMiddleware = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Reseña no encontrada' });
    }

    if (review.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'No autorizado' });
    }

    req.review = review;
    next();
  } catch (error) {
    return res.status(500).json({ message: 'Error al verificar permisos' });
  }
};

module.exports = ownershipMiddleware;
