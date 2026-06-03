const express = require('express');
const router = express.Router();
const {
  getAll,
  getMy,
  create,
  update,
  remove,
} = require('../controllers/reviewController');
const authMiddleware = require('../middleware/auth');
const ownershipMiddleware = require('../middleware/ownership');

router.use(authMiddleware);

router.get('/', getAll);

router.get('/my', getMy);

router.post('/', create);

router.put('/:id', ownershipMiddleware, update);

router.delete('/:id', ownershipMiddleware, remove);

module.exports = router;
