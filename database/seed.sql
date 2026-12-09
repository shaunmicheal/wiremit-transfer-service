INSERT INTO customers (id, full_name, email) VALUES
(1, 'Alice Moyo', 'alice@example.com'),
(2, 'Brian Dube', 'brian@example.com'),
(3, 'Chipo Ndlovu', 'chipo@example.com');

INSERT INTO recipients (id, customer_id, full_name, email) VALUES
(1, 1, 'David Moyo', 'david@example.com'),
(2, 1, 'Sarah Moyo', 'sarah@example.com'),
(3, 2, 'Peter Dube', 'peter@example.com'),
(4, 3, 'Mary Ndlovu', 'mary@example.com');

INSERT INTO transfers
(id, customer_id, recipient_id, amount, fee, total, status, created_at)
VALUES
(1, 1, 1, 100.00, 3.00, 103.00, 'PENDING', NOW() - INTERVAL '2 hours'),
(2, 1, 2, 50.00, 2.00, 52.00, 'PAID', NOW() - INTERVAL '3 days'),
(3, 1, 1, 200.00, 6.00, 206.00, 'FAILED', NOW() - INTERVAL '5 days'),
(4, 2, 3, 75.00, 2.25, 77.25, 'PENDING', NOW() - INTERVAL '90 minutes'),
(5, 2, 3, 300.00, 9.00, 309.00, 'PAID', NOW() - INTERVAL '10 days'),
(6, 2, 3, 40.00, 2.00, 42.00, 'CANCELLED', NOW() - INTERVAL '15 days'),
(7, 3, 4, 500.00, 15.00, 515.00, 'PENDING', NOW() - INTERVAL '30 minutes'),
(8, 3, 4, 66.67, 2.00, 68.67, 'PAID', NOW() - INTERVAL '1 month'),
(9, 1, 2, 1000.00, 30.00, 1030.00, 'PENDING', NOW() - INTERVAL '2 days'),
(10, 2, 3, 10.00, 2.00, 12.00, 'FAILED', NOW() - INTERVAL '2 months');

SELECT setval(pg_get_serial_sequence('customers', 'id'), (SELECT MAX(id) FROM customers));
SELECT setval(pg_get_serial_sequence('recipients', 'id'), (SELECT MAX(id) FROM recipients));
SELECT setval(pg_get_serial_sequence('transfers', 'id'), (SELECT MAX(id) FROM transfers));

-- Customer 4 intentionally has no transfers.
INSERT INTO customers (full_name, email)
VALUES ('Tendai Muchengeti', 'tendai@example.com');
