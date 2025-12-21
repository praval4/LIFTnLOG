const router = require("express").Router();
const elogController = require("../controllers/elog.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.post("/create/elog/:setId", authMiddleware.authUserMiddleware, elogController.createElog);
router.get("/get/elog/:setId", authMiddleware.authUserMiddleware, elogController.getElogs);
router.delete("/delete/elog/:id", authMiddleware.authUserMiddleware, elogController.deleteElog);
router.delete("/deleteAll/elog/:setId", authMiddleware.authUserMiddleware, elogController.deleteAllElogs);

module.exports = router;
