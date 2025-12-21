const express = require('express');
const router = express.Router();
const weightController = require('../controllers/weight.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.post('/add-weight', authMiddleware.authUserMiddleware, weightController.addWeight);
router.get('/get-weight', authMiddleware.authUserMiddleware, weightController.getWeight);
router.delete('/delete-weight/:id', authMiddleware.authUserMiddleware, weightController.deleteWeight);
router.delete('/delete-all-weight', authMiddleware.authUserMiddleware, weightController.deleteAllWeight);

module.exports = router;  