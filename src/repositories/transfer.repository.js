const pool = require("../config/database");

async function createTransfer({ customerId, recipientId, amount, fee, total }) {
    const query = `
        INSERT INTO transfers
            (customer_id, recipient_id, amount, fee, total, status)
        VALUES ($1, $2, $3, $4, $5, 'PENDING')
        RETURNING
            id,
            customer_id AS "customerId",
            recipient_id AS "recipientId",
            amount,
            fee,
            total,
            status,
            created_at AS "createdAt"
    `;

    const result = await pool.query(query, [
        customerId,
        recipientId,
        amount,
        fee,
        total
    ]);

    return result.rows[0];
}

async function findTransferById(id) {
    const result = await pool.query(
        `SELECT
            id,
            customer_id AS "customerId",
            recipient_id AS "recipientId",
            amount,
            fee,
            total,
            status,
            created_at AS "createdAt"
         FROM transfers
         WHERE id = $1`,
        [id]
    );

    return result.rows[0] || null;
}

async function cancelTransfer(id) {
    const result = await pool.query(
        `UPDATE transfers
         SET status = 'CANCELLED'
         WHERE id = $1 AND status = 'PENDING'
         RETURNING
            id,
            customer_id AS "customerId",
            recipient_id AS "recipientId",
            amount,
            fee,
            total,
            status,
            created_at AS "createdAt"`,
        [id]
    );

    return result.rows[0] || null;
}

async function findCustomerTransfers(customerId, status) {
    const values = [customerId];

    let query = `
        SELECT
            id,
            customer_id AS "customerId",
            recipient_id AS "recipientId",
            amount,
            fee,
            total,
            status,
            created_at AS "createdAt"
        FROM transfers
        WHERE customer_id = $1
    `;

    if (status) {
        values.push(status);
        query += " AND status = $2";
    }

    query += " ORDER BY created_at DESC";

    const result = await pool.query(query, values);
    return result.rows;
}

module.exports = {
    createTransfer,
    findTransferById,
    cancelTransfer,
    findCustomerTransfers
};
