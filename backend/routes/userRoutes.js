const router = require("express").Router();
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const { getUsers, deleteUser } = require("../controllers/userController");

router.get("/", protect, authorize("admin", "manager"), getUsers);
router.delete("/:id", protect, authorize("admin"), deleteUser);

module.exports = router;

