const mysql = require('mysql2/promise');


const pool = mysql.createPool({
  host:'localhost',
  user:'root',
  password:'vaishnavi@123',
  database:'bookstoredb',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

async function connectDB() {
  try {
    const connection = await pool.getConnection();
    console.log('Connected to MySQL database!');
    connection.release(); 
  } catch (error) {
    console.error('Error connecting to MySQL:', error.message);
    process.exit(1);
  }
}

module.exports ={pool, connectDB};