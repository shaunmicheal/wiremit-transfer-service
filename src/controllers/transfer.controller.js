const transferService = require("../services/transfer.service");

async function createTransfer(req, res) {
    const transfer = await transferService.createTransfer(req.body);
    res.status(201).json({
        message: "Transfer created successfully.",
        data: transfer
    });
}

async function getTransfer(req, res) {
    const transfer = await transferService.getTransfer(req.params.id);
    res.status(200).json({ data: transfer });
}

async function cancelTransfer(req, res) {
    const transfer = await transferService.cancelTransfer(req.params.id);
    res.status(200).json({
        message: "Transfer cancelled successfully.",
        data: transfer
    });
}

async function getCustomerTransfers(req, res) {
    const transfers = await transferService.getCustomerTransfers(
        req.params.id,
        req.query.status
    );

    res.status(200).json({
        count: transfers.length,
        data: transfers
    });
}

module.exports = {
    createTransfer,
    getTransfer,
    cancelTransfer,
    getCustomerTransfers
};
