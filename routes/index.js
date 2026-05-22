const router = require("express").Router();

// Root Home route
router.get("/", (req, res) => {
  res.send("🚀 Contacts API is running");
});

// Contacts routes
router.use("/contacts", require("./contacts"));

module.exports = router;
