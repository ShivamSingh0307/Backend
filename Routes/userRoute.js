const express = require("express");
const router = express.Router();

const {
  registerUser,
  getAllUsers,
  deleteUser
} = require("../Controllers/userController");

router.post("/user-register", registerUser);
router.get("/get", getAllUsers);
router.delete("/delete/:id", deleteUser);


module.exports = router;