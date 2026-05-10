const router = require("express").Router();
const ctrl = require("../controllers/projectController");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, ctrl.createProject);
router.get("/", auth, ctrl.getProjects);

module.exports = router;
