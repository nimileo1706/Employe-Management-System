const mysql = require("mysql2");

// Create a connection to MySQL
const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Nimi@1706",
    database: "employee_management"
});

// Connect to the database
connection.connect((err) => {
    if (err) {
        console.log("Database Connection Failed!");
        console.log(err);
    } else {
        console.log("Database Connected Successfully!");
    }
});

// Export the connection
module.exports = connection;