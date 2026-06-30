const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// =========================
// LOGIN
// =========================
app.post("/login", (req, res) => {

    console.log("Login Request:", req.body);

    const { username, password } = req.body;

    const sql = "SELECT * FROM users WHERE username=? AND password=?";

    db.query(sql, [username, password], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }
        console.log("Query Result:", result);

        if (result.length > 0) {

            res.json({
                success: true,
                message: "Login Successful"
            });

        } else {

            res.json({
                success: false,
                message: "Invalid Username or Password"
            });

        }

    });

});

// =========================
// ADD EMPLOYEE
// =========================
app.post("/addEmployee", (req, res) => {

    const { name, email, department, salary } = req.body;

    const sql =
        "INSERT INTO employee(name,email,department,salary) VALUES(?,?,?,?)";

    db.query(sql, [name, email, department, salary], (err, result) => {

        if (err) {

            console.log(err);

            return res.json({
                success: false,
                message: "Employee Not Added!"
            });

        }

        res.json({
            success: true,
            message: "Employee Added Successfully!"
        });

    });

});

// =========================
// VIEW EMPLOYEES
// =========================
app.get("/employees", (req, res) => {

    const sql = "SELECT * FROM employee";

    db.query(sql, (err, result) => {

        if (err) {

            return res.json({
                success: false,
                message: "Unable to Fetch Employees"
            });

        }

        res.json(result);

    });

});

// =========================
// UPDATE EMPLOYEE
// =========================
app.put("/updateEmployee", (req, res) => {

    const { id, name, email, department, salary } = req.body;

    const sql = `
        UPDATE employee
        SET
        name=?,
        email=?,
        department=?,
        salary=?
        WHERE id=?
    `;

    db.query(sql, [name, email, department, salary, id], (err, result) => {

        if (err) {

            console.log(err);

            return res.json({
                success: false,
                message: "Update Failed"
            });

        }

        res.json({
            success: true,
            message: "Employee Updated Successfully!"
        });

    });

});

// =========================
// DELETE EMPLOYEE
// =========================
app.delete("/deleteEmployee/:id", (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM employee WHERE id=?";

    db.query(sql, [id], (err, result) => {

        if (err) {

            console.log(err);

            return res.json({
                success: false,
                message: "Delete Failed!"
            });

        }

        res.json({
            success: true,
            message: "Employee Deleted Successfully!"
        });

    });

});

// =========================
// SERVE FRONTEND
// =========================
app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/", (req, res) => {

    res.sendFile(path.join(__dirname, "../frontend/login.html"));

});

// =========================
// START SERVER
// =========================
const PORT = 3000;

app.listen(PORT, () => {

    console.log("=================================");
    console.log("Database Connected Successfully!");
    console.log(`Server Running at http://localhost:${PORT}`);
    console.log("=================================");

});