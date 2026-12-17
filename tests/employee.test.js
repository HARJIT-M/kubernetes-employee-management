
const request = require("supertest");
const app = require("../server");

describe("Employee Management API", () => {

    test("GET / should return API status", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.text).toBe(
            "Employee Management API is running!"
        );
    });

    test("GET /employees should return employees", async () => {
        const response = await request(app).get("/employees");

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
    });

    test("GET /employees/1 should return Arun", async () => {
        const response = await request(app).get("/employees/1");

        expect(response.statusCode).toBe(200);
        expect(response.body.name).toBe("Arun");
    });

    test("GET /employees/999 should return 404", async () => {
        const response = await request(app).get("/employees/999");

        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe("Employee not found");
    });

    test("POST /employees should add an employee", async () => {
        const response = await request(app)
            .post("/employees")
            .send({
                name: "Karthik",
                department: "DevOps",
                salary: 40000
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.employee.name).toBe("Karthik");
    });

});
