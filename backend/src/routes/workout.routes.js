const router = require("express").Router();
const workoutController = require("../controllers/workout.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.post("/create/workout/:planId", authMiddleware.authUserMiddleware, workoutController.createWorkout);
router.get("/get/workouts/:planId", authMiddleware.authUserMiddleware, workoutController.getWorkouts);
router.delete("/delete/workout/:id", authMiddleware.authUserMiddleware, workoutController.deleteWorkout);
router.delete("/delete/all/workouts/:planId", authMiddleware.authUserMiddleware, workoutController.deleteAllWorkouts);

module.exports = router;