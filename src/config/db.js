const mysql = require("mysql2");

let conn = mysql.createConnection({
    host: "localhost",   // fix typo here
    user: "root",
    password: "root",
    database: "sessionproject"
});

conn.connect((err) => {
    if (err) {
        console.log("Database not connected", err.message);
    } else {
        console.log("Database is connected");
    }
});

module.exports = conn;
