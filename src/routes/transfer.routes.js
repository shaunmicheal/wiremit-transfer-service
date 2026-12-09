const express = require("express");
const controller = require("../controllers/transfer.controller");

const router = express.Router();

router.post("/", controller.createTransfer);
router.get("/:id", controller.getTransfer);
router.patch("/:id/cancel", controller.cancelTransfer);

module.exports = router;
