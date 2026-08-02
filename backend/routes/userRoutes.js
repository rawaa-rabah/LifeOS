const express = require("express");
const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");
const {
  getMe,
  updateProfile,
  updatePassword,
  updateNotifications,
updateAvatar,

} = require("../controllers/userController");

const router = express.Router();

router.use(protect);

router.get("/me", getMe);
router.patch("/me", updateProfile);
router.patch("/me/password", updatePassword);
router.patch("/me/notifications", updateNotifications);
router.patch("/me/avatar", upload.single("avatar"), updateAvatar);
module.exports = router;