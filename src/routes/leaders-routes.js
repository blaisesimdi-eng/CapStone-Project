const express = require("express");
const {
  registerLeaders,
  loginLeaders,
} = require("../controller/leaders/register-leaders");
const {getLeader, getOneLeader} = require("../controller/leaders/get-leaders");
const authorizeRole = require("../middleware/role-acess");
const authtenticate = require("../middleware/authtenticate");
const router = express.Router();

router.get("/", (req, res) => {
  return res.json({
    message: "Welcome to leaders route",
  });
});
router.post("/register", registerLeaders);
router.post(
  "/login",
  loginLeaders,
);
router.get("/getLeader", authtenticate, getLeader);

router.get("/getLeader/:id", authtenticate, authorizeRole("admin"), getOneLeader
);
module.exports = router;
