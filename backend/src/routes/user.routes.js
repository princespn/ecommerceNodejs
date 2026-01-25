const express = require("express");
const {
  registerUser,
  loginUser,
  getUserById,
} = require("../controller/user.controller");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/:id", getUserById);

module.exports = router;
