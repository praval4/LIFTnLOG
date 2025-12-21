const router = require('express').Router();
const planController = require('../controllers/plan.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.post('/create/plan', authMiddleware.authUserMiddleware, planController.createPlan);
router.get('/fetch/plan', authMiddleware.authUserMiddleware, planController.fetchPlan);
router.delete('/delete/plan/:id', authMiddleware.authUserMiddleware, planController.deletePlan);
router.delete('/delete/all', authMiddleware.authUserMiddleware, planController.deleteAll);

module.exports = router;
