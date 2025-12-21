const router = require("express").Router();
const setController = require("../controllers/set.controller");
const userMiddleware = require("../middlewares/auth.middleware");

router.post("/create/set/:exercise", userMiddleware.authUserMiddleware, setController.createSet);
router.get("/get/set/:exercise", userMiddleware.authUserMiddleware, setController.getAllSets);
router.delete("/delete/set/:setId", userMiddleware.authUserMiddleware, setController.deleteSet);
router.delete("/delete/all/set/:exercise", userMiddleware.authUserMiddleware, setController.deleteAllSets);

module.exports = router;