require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const User = require('../models/User');
const Review = require('../models/Review');
const connectDB = require('../config/database');

const seed = async () => {
  try {
    await connectDB();

    await User.deleteMany({});
    await Review.deleteMany({});
    console.log('🗑️  Colecciones limpiadas');

    const juan = await User.create({
      nombre: 'Juan García',
      email: 'juan@test.com',
      password: '123456',
    });

    const maria = await User.create({
      nombre: 'María López',
      email: 'maria@test.com',
      password: '123456',
    });

    console.log('Usuarios creados: juan@test.com, maria@test.com');

    await Review.create([
      {
        nombreRestaurante: 'La Parrilla del Chef',
        calificacion: 5,
        fechaVisita: new Date('2024-11-15'),
        observaciones: 'Excelente carne y servicio impecable. El ambiente es muy agradable.',
        userId: juan._id,
      },
      {
        nombreRestaurante: 'Sushi Kyoto',
        calificacion: 4,
        fechaVisita: new Date('2024-11-20'),
        observaciones: 'Muy buen sushi, fresco y bien presentado. Un poco caro pero vale la pena.',
        userId: juan._id,
      },
      {
        nombreRestaurante: 'Pizzería Roma',
        calificacion: 3,
        fechaVisita: new Date('2024-11-25'),
        observaciones: 'Pizza aceptable, pero la masa estaba un poco gruesa para mi gusto.',
        userId: maria._id,
      },
      {
        nombreRestaurante: 'El Rincón Colombiano',
        calificacion: 5,
        fechaVisita: new Date('2024-12-01'),
        observaciones: 'La mejor bandeja paisa de la ciudad. Porciones generosas y precio justo.',
        userId: maria._id,
      },
      {
        nombreRestaurante: 'Burger House',
        calificacion: 4,
        fechaVisita: new Date('2024-12-05'),
        observaciones: 'Hamburguesas artesanales deliciosas. Las papas fritas son increíbles.',
        userId: juan._id,
      },
    ]);

    console.log('Reseñas de prueba creadas');
    console.log('\n Seed completado exitosamente!');
    console.log('\n Credenciales de prueba:');
    console.log('   • juan@test.com / 123456');
    console.log('   • maria@test.com / 123456');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error en seed:', error);
    process.exit(1);
  }
};

seed();
