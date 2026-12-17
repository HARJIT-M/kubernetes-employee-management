
const express = require("express");

const app = express();

app.use(express.json());

// Sample employee data
let employees = [
    {
        id: 1,
        name: "Arun",
        department: "IT",
        salary: 30000
    },
    {
        id: 2,
        name: "Priya",
        department: "HR",
        salary: 35000
    }
];

// Home route
app.get("/", (req, res) => {
    res.send("Employee Management API is running!");
});

// Get all employees
app.get("/employees", (req, res) => {
    res.json(employees);
});

// Get employee by ID
app.get("/employees/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    res.json(employee);
});

// Add a new employee
app.post("/employees", (req, res) => {
    const newEmployee = {
        id: employees.length + 1,
        name: req.body.name,
        department: req.body.department,
        salary: req.body.salary
    };

    employees.push(newEmployee);

    res.status(201).json({
        message: "Employee added successfully",
        employee: newEmployee
    });
});

// Server port
module.exports = app;

if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

