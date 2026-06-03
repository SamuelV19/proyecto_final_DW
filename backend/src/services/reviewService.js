const Review = require('../models/Review');

const getAllReviews = async () => {
  return Review.find()
    .populate('userId', 'nombre email')
    .sort({ createdAt: -1 });
};

const getMyReviews = async (userId) => {
  return Review.find({ userId })
    .populate('userId', 'nombre email')
    .sort({ createdAt: -1 });
};

const createReview = async (data, userId) => {
  const review = await Review.create({ ...data, userId });
  return review.populate('userId', 'nombre email');
};

const updateReview = async (review, data) => {
  const { nombreRestaurante, calificacion, fechaVisita, observaciones } = data;
  if (nombreRestaurante !== undefined) review.nombreRestaurante = nombreRestaurante;
  if (calificacion !== undefined) review.calificacion = calificacion;
  if (fechaVisita !== undefined) review.fechaVisita = fechaVisita;
  if (observaciones !== undefined) review.observaciones = observaciones;
  await review.save();
  return review.populate('userId', 'nombre email');
};

const deleteReview = async (review) => {
  await review.deleteOne();
};

module.exports = {
  getAllReviews,
  getMyReviews,
  createReview,
  updateReview,
  deleteReview,
};
