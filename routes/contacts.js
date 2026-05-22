const express = require("express");
const router = express.Router();

const {
  getAllContacts,
  getSingleContact,
} = require("../controllers/contactsController");

// GET all contacts
router.get("/", getAllContacts);

// GET single contact
router.get("/:id", getSingleContact);

module.exports = router;