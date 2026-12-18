
const request = require("supertest");
const app = require("../server");
const Employee = require("../models/Employee");

jest.mock("../models/Employee");

describe("Employee Management API", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("GET / should return API status", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.text).toBe(
            "Employee Management API is running!"
        );
    });

    test("GET /employees should return employees", async () => {
        Employee.find.mockResolvedValue([
            {
                _id: "507f1f77bcf86cd799439011",
                name: "Arun",
                department: "IT",
                salary: 30000
            }
        ]);

        const response = await request(app).get("/employees");

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toBe(1);
        expect(response.body[0].name).toBe("Arun");
    });

    test("GET /employees/:id should return an employee", async () => {
        Employee.findById.mockResolvedValue({
            _id: "507f1f77bcf86cd799439011",
            name: "Arun",
            department: "IT",
            salary: 30000
        });

        const response = await request(app).get(
            "/employees/507f1f77bcf86cd799439011"
        );

        expect(response.statusCode).toBe(200);
        expect(response.body.name).toBe("Arun");
    });

    test("GET /employees/invalid-id should return 404", async () => {
        const response = await request(app).get("/employees/999");

        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe("Employee not found");
    });

    test("POST /employees should add an employee", async () => {
        Employee.create.mockResolvedValue({
            _id: "507f1f77bcf86cd799439012",
            name: "Karthik",
            department: "Development",
            salary: 40000
        });

        const response = await request(app)
            .post("/employees")
            .send({
                name: "Karthik",
                department: "Development",
                salary: 40000
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.employee.name).toBe("Karthik");
    });

});
