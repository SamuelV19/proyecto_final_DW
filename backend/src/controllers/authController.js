const { loginService } = require('../services/authService');

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email y contraseña son obligatorios' });
    }

    const { token, user } = await loginService(email, password);

    res.status(200).json({
      message: 'Login exitoso',
      token,
      user,
    });
  } catch (error) {
    res.status(401).json({ message: error.message || 'Error al iniciar sesión' });
  }
};

module.exports = { login };
