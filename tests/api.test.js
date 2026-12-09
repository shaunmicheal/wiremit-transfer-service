jest.mock("../src/config/database", () => ({
    query: jest.fn()
}));

const request = require("supertest");
const app = require("../src/app");
const pool = require("../src/config/database");

describe("Wiremit Transfer API", () => {
    beforeEach(() => {
        pool.query.mockReset();
    });

    describe("GET /health", () => {
        test("returns 200 when the database is reachable", async () => {
            pool.query.mockResolvedValueOnce({ rows: [{ "?column?": 1 }] });

            const response = await request(app).get("/health");

            expect(response.status).toBe(200);
            expect(response.body).toEqual({ status: "ok" });
        });

        test("returns 500 when the database is unavailable", async () => {
            pool.query.mockRejectedValueOnce(new Error("Database unavailable"));

            const response = await request(app).get("/health");

            expect(response.status).toBe(500);
            expect(response.body).toHaveProperty("error");
        });
    });

    describe("POST /transfers", () => {
        test("creates a valid transfer and returns 201", async () => {
            pool.query
                .mockResolvedValueOnce({ rows: [{ id: 1 }] })
                .mockResolvedValueOnce({ rows: [{ id: 1 }] })
                .mockResolvedValueOnce({
                    rows: [{
                        id: 12,
                        customerId: 1,
                        recipientId: 1,
                        amount: "100.00",
                        fee: "3.00",
                        total: "103.00",
                        status: "PENDING",
                        createdAt: new Date().toISOString()
                    }]
                });

            const response = await request(app)
                .post("/transfers")
                .send({
                    customerId: 1,
                    recipientId: 1,
                    amount: 100
                });

            expect(response.status).toBe(201);
            expect(response.body.data.status).toBe("PENDING");
            expect(response.body.data.fee).toBe("3.00");
            expect(response.body.data.total).toBe("103.00");
        });

        test("rejects an amount below USD 10", async () => {
            const response = await request(app)
                .post("/transfers")
                .send({
                    customerId: 1,
                    recipientId: 1,
                    amount: 5
                });

            expect(response.status).toBe(400);
            expect(response.body).toHaveProperty("error");
            expect(pool.query).not.toHaveBeenCalled();
        });
    });

    describe("GET /transfers/:id", () => {
        test("returns 404 when a transfer does not exist", async () => {
            pool.query.mockResolvedValueOnce({ rows: [] });

            const response = await request(app).get("/transfers/99999");

            expect(response.status).toBe(404);
            expect(response.body).toHaveProperty("error");
        });
    });
});
