const router = require("express").Router();
const exerciseController = require("../controllers/exercise.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.post("/add/exercise/:workoutId", authMiddleware.authUserMiddleware, exerciseController.addExercise);
router.get("/get/exercises/:workoutId", authMiddleware.authUserMiddleware, exerciseController.getAllExercises);
router.delete("/delete/exercise/:id", authMiddleware.authUserMiddleware, exerciseController.deleteExercise);
router.delete("/delete/exercises/:workoutId", authMiddleware.authUserMiddleware, exerciseController.deleteAllExercises);

module.exports = router;
