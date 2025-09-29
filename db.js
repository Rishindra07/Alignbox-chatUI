require('dotenv').config();
const mysql = require('mysql2/promise');

let pool;

async function initDB() {
    try {
        pool = await mysql.createPool({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASS,
            database: process.env.DB_NAME,
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0
        });

        const conn = await pool.getConnection();
        console.log('✅ Connected to MySQL!');
        conn.release();
    } catch (err) {
        console.error('❌ Failed to initialize DB pool:', err);
        process.exit(1); // stop server if DB fails
    }
}

function getPool() {
    if (!pool) throw new Error('DB pool is not initialized yet');
    return pool;
}

module.exports = { initDB, getPool };
