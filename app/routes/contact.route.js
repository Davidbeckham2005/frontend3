const express = require("express");
const contacts = require("../controllers/contact.controllers");
const router = express.Router();
router.route("/")
    .get(contacts.findAll)
    .post(contacts.create)
    .delete(contacts.deleteAll);

router.route("/farorite")
    .get(contacts.findAllFavorite);


router.route("/:id")
    .get(contacts.FindOne)
    .put(contacts.update)
    .delete(contacts.delete);

module.exports = router;