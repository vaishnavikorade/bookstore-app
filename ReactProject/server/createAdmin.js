const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');

// Database connection
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',     
  password: 'vaishnavi@123', 
  database: 'bookstoredb'     
});

(async () => {
  try {
    const hashedPassword = await bcrypt.hash("admin123", 10);

    await pool.query(
      "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)",
      ["admin", "admin@gmail.com", hashedPassword, "admin"]
    );

    console.log(" Admin user created successfully!");
    console.log(" Email: admin@gmail.com | Password: admin123");
    process.exit();
  } catch (err) {
    console.error(" Error:", err.message);
    process.exit(1);
  }
})();