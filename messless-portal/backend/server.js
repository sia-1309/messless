const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Create a connection pool to the database
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'messless_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Helper to check DB connection
app.get('/api/health', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    res.status(500).json({ status: 'error', database: 'disconnected', error: error.message });
  }
});

// GET Dashboard stats
app.get('/api/dashboard/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Fetch user details
    const [userRows] = await pool.query('SELECT * FROM users WHERE id = ?', [userId]);
    if (userRows.length === 0) return res.status(404).json({ error: 'User not found' });
    const user = userRows[0];

    // Get attendance count for current month
    const currentMonth = new Date().toISOString().substring(0, 7); // YYYY-MM
    const [attRows] = await pool.query(`
      SELECT COUNT(*) as count FROM attendance 
      WHERE user_id = ? AND DATE_FORMAT(check_in_time, '%Y-%m') = ?
    `, [userId, currentMonth]);
    
    // Get average rating
    const [ratingRows] = await pool.query('SELECT AVG(rating) as avgRating FROM ratings WHERE user_id = ?', [userId]);

    res.json({
      user: {
        name: user.name,
        rollNo: user.roll_no,
        balance: user.balance,
        streak: user.streak
      },
      stats: {
        attendanceCount: attRows[0].count,
        avgRating: ratingRows[0].avgRating ? parseFloat(ratingRows[0].avgRating).toFixed(1) : 'N/A'
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET Menu for today
app.get('/api/menu', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const [meals] = await pool.query('SELECT * FROM meals WHERE date = ? ORDER BY type ASC', [today]);
    res.json(meals);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST Check-in
app.post('/api/attendance/check-in', async (req, res) => {
  try {
    const { userId, mealId } = req.body;
    
    // Simple check if already checked in
    const [existing] = await pool.query('SELECT * FROM attendance WHERE user_id = ? AND meal_id = ?', [userId, mealId]);
    if (existing.length > 0) {
      return res.status(400).json({ error: 'Already checked in for this meal' });
    }

    await pool.query('INSERT INTO attendance (user_id, meal_id) VALUES (?, ?)', [userId, mealId]);
    
    // Update streak (simplified logic)
    await pool.query('UPDATE users SET streak = streak + 1 WHERE id = ?', [userId]);
    
    res.json({ success: true, message: 'Checked in successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST Rating
app.post('/api/ratings', async (req, res) => {
  try {
    const { userId, mealId, rating, feedback, tags } = req.body;
    await pool.query(
      'INSERT INTO ratings (user_id, meal_id, rating, feedback, tags) VALUES (?, ?, ?, ?, ?)', 
      [userId, mealId, rating, feedback, JSON.stringify(tags || [])]
    );
    res.json({ success: true, message: 'Rating submitted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
