const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  getProjects,
  getProjectById,
  createProject,
  deleteProject,
  addSection,
  toggleSection,
  deleteSection,
} = require("../controllers/projectController");

const router = express.Router();

router.use(protect);

router.get("/", getProjects);
router.post("/", createProject);
router.get("/:id", getProjectById);
router.delete("/:id", deleteProject);

router.post("/:id/sections", addSection);
router.patch("/:id/sections/:sectionId", toggleSection);
router.delete("/:id/sections/:sectionId", deleteSection);

module.exports = router;