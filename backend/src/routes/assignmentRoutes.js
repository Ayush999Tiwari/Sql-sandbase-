const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const validate = require("../middleware/validate");
const assignmentController = require("../controllers/assignmentController");
const { createAssignmentSchema } = require("../validations/assignmentValidation");

// Route for sequential numeric ID (must be first!)
router.get("/seq/:seqId", assignmentController.getAssignmentBySeqId);

// Route for MongoDB _id
router.get("/:id", assignmentController.getSingleAssignment);

router.get("/", assignmentController.getAllAssignments);

router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  validate(createAssignmentSchema),
  assignmentController.createAssignment
);

router.put("/:id", authMiddleware, adminMiddleware, assignmentController.updateAssignment);

router.delete("/:id", authMiddleware, adminMiddleware, assignmentController.deleteAssignment);

router.post("/:id/hint", authMiddleware, assignmentController.getHint);

module.exports = router;