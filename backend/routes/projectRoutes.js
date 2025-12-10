const router = require("express").Router();
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const {
    createProject,
    getProjects,
    updateProject,
    deleteProject
} = require("../controllers/projectController");

router.get("/", protect, getProjects);
router.post("/", protect, authorize("admin", "manager"), createProject);
router.put("/:id", protect, authorize("admin", "manager"), updateProject);
router.delete("/:id", protect, authorize("admin"), deleteProject);

module.exports = router;
