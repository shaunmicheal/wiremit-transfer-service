const transferRepository = require("../repositories/transfer.repository");
const customerRepository = require("../repositories/customer.repository");
const { calculateFee, formatCents, parseAmountToCents } = require("./fee.service");

class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
    }
}

function isValidId(value) {
    return /^[1-9]\d*$/.test(String(value));
}

async function createTransfer(data) {
    const { customerId, recipientId, amount } = data;

    if (!isValidId(customerId) || !isValidId(recipientId)) {
        throw new AppError("Customer ID and recipient ID must be valid positive integers.", 400);
    }

    let amountCents;

    try {
        amountCents = parseAmountToCents(amount);
    } catch {
        throw new AppError("Amount must be a valid monetary value with at most two decimal places.", 400);
    }

    if (amountCents < 1000 || amountCents > 100000) {
        throw new AppError("Transfer amount must be between USD 10 and USD 1,000.", 400);
    }

    const customer = await customerRepository.findCustomerById(customerId);

    if (!customer) {
        throw new AppError("Customer not found.", 400);
    }

    const recipient = await customerRepository.findRecipientForCustomer(
        recipientId,
        customerId
    );

    if (!recipient) {
        throw new AppError("Recipient does not belong to this customer.", 400);
    }

    const fee = calculateFee(amount);
    const total = formatCents(amountCents + Math.round(Number(fee) * 100));

    return transferRepository.createTransfer({
        customerId,
        recipientId,
        amount: formatCents(amountCents),
        fee,
        total
    });
}

async function getTransfer(id) {
    if (!isValidId(id)) {
        throw new AppError("Transfer ID must be a valid positive integer.", 400);
    }

    const transfer = await transferRepository.findTransferById(id);

    if (!transfer) {
        throw new AppError("Transfer not found.", 404);
    }

    return transfer;
}

async function cancelTransfer(id) {
    if (!isValidId(id)) {
        throw new AppError("Transfer ID must be a valid positive integer.", 400);
    }

    const existing = await transferRepository.findTransferById(id);

    if (!existing) {
        throw new AppError("Transfer not found.", 404);
    }

    if (existing.status !== "PENDING") {
        throw new AppError("Only pending transfers can be cancelled.", 409);
    }

    return transferRepository.cancelTransfer(id);
}

async function getCustomerTransfers(customerId, status) {
    if (!isValidId(customerId)) {
        throw new AppError("Customer ID must be a valid positive integer.", 400);
    }

    const customer = await customerRepository.findCustomerById(customerId);

    if (!customer) {
        throw new AppError("Customer not found.", 404);
    }

    const allowedStatuses = ["PENDING", "PAID", "FAILED", "CANCELLED"];

    if (status && !allowedStatuses.includes(status)) {
        throw new AppError("Invalid status filter.", 400);
    }

    return transferRepository.findCustomerTransfers(customerId, status);
}

module.exports = {
    AppError,
    createTransfer,
    getTransfer,
    cancelTransfer,
    getCustomerTransfers
};
