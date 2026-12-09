const express = require("express");
const controller = require("../controllers/transfer.controller");

const router = express.Router();

router.get("/:id/transfers", controller.getCustomerTransfers);

module.exports = router;
