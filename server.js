const express = require('express');
const cors = require('cors');
const path = require('path');
const { initDB, getPool } = require('./db');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 3000;

// Start DB first
initDB().then(() => {

    // 🔹 Fetch messages
    app.get('/api/messages', async (req, res) => {
        try {
            const pool = getPool();
            const [rows] = await pool.query('SELECT * FROM messages ORDER BY created_at ASC');
            res.json({ success: true, rows });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, error: 'DB error' });
        }
    });

    // 🔹 Add message
    app.post('/api/message', async (req, res) => {
        try {
            const pool = getPool();
            const { sender_name, anonymous, text } = req.body;

            if (!text || text.trim() === '') {
                return res.status(400).json({ success: false, error: 'Text required' });
            }

            const nameToSave = anonymous ? 'Anonymous' : (sender_name || 'Unknown');

            await pool.query(
                'INSERT INTO messages (sender_name, anonymous, text) VALUES (?, ?, ?)',
                [nameToSave, anonymous ? 1 : 0, text]
            );

            const [rows] = await pool.query('SELECT * FROM messages ORDER BY created_at ASC');
            res.json({ success: true, rows });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, error: 'DB error' });
        }
    });

    // 🔹 Serve frontend
    app.get(/.*/, (req, res) => {
        res.sendFile(path.join(__dirname, 'public', 'index.html'));
    });

    app.listen(PORT, () => {
        console.log(`🌐 Server running at http://localhost:${PORT}`);
    });

}).catch(err => {
    console.error('❌ Failed to initialize DB:', err);
});
