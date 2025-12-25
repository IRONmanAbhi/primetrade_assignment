import request from "supertest";
import app from "../app.js";

describe("Auth", () => {
    it("registers user", async () => {
        const res = await request(app).post("/api/v1/auth/register").send({
            name: "Test",
            email: "test@test.com",
            password: "password123"
        });
        expect(res.statusCode).toBe(201);
    });
});
