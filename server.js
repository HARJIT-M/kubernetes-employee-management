
const express = require("express");
const mongoose = require("mongoose");

const Employee = require("./models/Employee");

const app = express();

app.use(express.json());


// MongoDB connection
async function connectDatabase() {
    const mongoHost = process.env.MONGO_HOST || "mongodb";

    await mongoose.connect(`mongodb://${mongoHost}:27017/employees`, {
    user: process.env.MONGO_USERNAME,
    pass: process.env.MONGO_PASSWORD,
    authSource: "admin"
    });

    console.log("MongoDB connected successfully!");

    // Insert sample employees if database is empty
    const count = await Employee.countDocuments();

    if (count === 0) {
        await Employee.insertMany([
            {
                name: "Arun",
                department: "IT",
                salary: 30000
            },
            {
                name: "Priya",
                department: "HR",
                salary: 35000
            }
        ]);

        console.log("Sample employees inserted!");
    }
}

// Home route
app.get("/", (req, res) => {
    res.send("Employee Management API is running!");
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        message: "Employee API is healthy"
    });
});

// Get all employees
app.get("/employees", async (req, res) => {
    try {
        const employees = await Employee.find();

        res.json(employees);
    } catch (error) {
        res.status(500).json({ message: "Database error" });
    }
});

// Get employee by ID
app.get("/employees/:id", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        const employee = await Employee.findById(req.params.id);

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.json(employee);
    } catch (error) {
        res.status(500).json({ message: "Database error" });
    }
});

// Add a new employee
app.post("/employees", async (req, res) => {
    try {
        const newEmployee = await Employee.create({
            name: req.body.name,
            department: req.body.department,
            salary: req.body.salary
        });

        res.status(201).json({
            message: "Employee added successfully",
            employee: newEmployee
        });
    } catch (error) {
        res.status(400).json({
            message: "Unable to add employee"
        });
    }
});

// Export application
module.exports = app;

// Start server
if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    connectDatabase()
        .then(() => {
            app.listen(PORT, () => {
                console.log(`Server running on port ${PORT}`);
            });
        })
        .catch(error => {
            console.error("Database connection failed:", error.message);
            process.exit(1);
        });
}
