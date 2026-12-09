const pool = require("../config/database");

async function findCustomerById(id) {
    const result = await pool.query(
        "SELECT id FROM customers WHERE id = $1",
        [id]
    );

    return result.rows[0] || null;
}

async function findRecipientForCustomer(recipientId, customerId) {
    const result = await pool.query(
        `SELECT id
         FROM recipients
         WHERE id = $1 AND customer_id = $2`,
        [recipientId, customerId]
    );

    return result.rows[0] || null;
}

module.exports = {
    findCustomerById,
    findRecipientForCustomer
};
