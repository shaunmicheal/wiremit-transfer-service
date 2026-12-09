function parseAmountToCents(amount) {
    const value = String(amount).trim();

    if (!/^\d+(\.\d{1,2})?$/.test(value)) {
        throw new Error("Amount must be a valid monetary value with at most two decimal places.");
    }

    const [whole, fraction = ""] = value.split(".");
    const cents = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));

    if (!Number.isSafeInteger(cents) || cents <= 0) {
        throw new Error("Amount must be greater than zero and within the supported range.");
    }

    return cents;
}

function calculateFeeCents(amount) {
    const amountCents = parseAmountToCents(amount);

    // 3% of the amount, rounded to the nearest cent.
    const percentageFee = Math.round((amountCents * 3) / 100);

    // Wiremit charges a minimum fee of USD 2.00.
    return Math.max(200, percentageFee);
}

function formatCents(cents) {
    return (cents / 100).toFixed(2);
}

function calculateFee(amount) {
    return formatCents(calculateFeeCents(amount));
}

module.exports = {
    calculateFee,
    calculateFeeCents,
    parseAmountToCents,
    formatCents
};
