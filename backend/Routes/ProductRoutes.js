const ensureAuthentication = require("../middleware/Auth");

const router = require("express").Router();

router.get("/", ensureAuthentication, (req, res) => {
    console.log("....Logged in user details....",req.user)
  res.status(200).json([
    {
      name: "mobile",
      price: 10000,
    },
    {
      name: "tv",
      price: 10000,
    }
  ])
});

module.exports = router;
