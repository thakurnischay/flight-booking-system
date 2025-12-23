const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "flight_system"
});

db.connect((err) => {
  if (err) console.error("MySQL connection failed:", err.message);
  else console.log("MySQL Connected Successfully");
});

module.exports = db;
