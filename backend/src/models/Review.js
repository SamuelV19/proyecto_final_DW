const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    nombreRestaurante: {
      type: String,
      required: [true, 'El nombre del restaurante es obligatorio'],
      trim: true,
    },
    calificacion: {
      type: Number,
      required: [true, 'La calificación es obligatoria'],
      min: [1, 'La calificación mínima es 1'],
      max: [5, 'La calificación máxima es 5'],
    },
    fechaVisita: {
      type: Date,
      required: [true, 'La fecha de visita es obligatoria'],
    },
    observaciones: {
      type: String,
      required: [true, 'Las observaciones son obligatorias'],
      trim: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Review', reviewSchema);
