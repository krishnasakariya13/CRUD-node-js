
const mysql = require("mysql2/promise");
require("dotenv").config();
 
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "krishna13@",
  database: process.env.DB_NAME || "tasks_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
 
(async () => {
  try {
    const conn = await pool.getConnection();
    console.log("Database connected successfully!");
    conn.release();
  } catch (err) {
    console.error("Database connection failed:", err.message);
  }
})();
 
module.exports = pool;