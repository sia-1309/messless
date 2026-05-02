const mysql = require('mysql2/promise');

async function setupDatabase() {
  console.log('Connecting to MySQL Server...');
  // Connect without database first to create it
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '' // Default XAMPP password
  });

  try {
    console.log('Creating database messless_db if it does not exist...');
    await connection.query('CREATE DATABASE IF NOT EXISTS messless_db;');
    await connection.query('USE messless_db;');

    console.log('Creating tables...');

    // Users Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        roll_no VARCHAR(50) UNIQUE NOT NULL,
        hostel_name VARCHAR(100),
        room_no VARCHAR(50),
        balance DECIMAL(10,2) DEFAULT 0.00,
        streak INT DEFAULT 0
      );
    `);

    // Meals Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS meals (
        id INT AUTO_INCREMENT PRIMARY KEY,
        date DATE NOT NULL,
        type ENUM('Breakfast', 'Lunch', 'Dinner') NOT NULL,
        items JSON NOT NULL,
        status ENUM('past', 'active', 'upcoming') NOT NULL
      );
    `);

    // Attendance Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS attendance (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT,
        meal_id INT,
        check_in_time DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (meal_id) REFERENCES meals(id)
      );
    `);

    console.log('Inserting seed data...');

    // Seed User
    await connection.query(`
      INSERT IGNORE INTO users (id, name, email, roll_no, hostel_name, room_no, balance, streak) 
      VALUES (1, 'Vansh Sharma', 'vansh.sharma@example.edu', '2026 CS', 'Nilgiri Boys Hostel', 'B-214', 2450.00, 3)
    `);

    // Seed Meals (For today's date, let's use the current date so it looks dynamic)
    const today = new Date().toISOString().split('T')[0];

    // Clear existing meals for today to prevent duplicates on re-run
    await connection.query(`DELETE FROM meals WHERE date = ?`, [today]);

    await connection.query(`
      INSERT INTO meals (date, type, items, status) VALUES 
      (?, 'Breakfast', '{"items": [{"name": "Idli & Sambar", "rating": 4.1}, {"name": "Coconut Chutney"}, {"name": "Coffee / Tea"}]}', 'past'),
      (?, 'Lunch', '{"items": [{"name": "Rajma Masala", "rating": 4.5}, {"name": "Jeera Rice"}, {"name": "Aloo Gobi"}]}', 'active'),
      (?, 'Dinner', '{"items": [{"name": "Paneer Butter Masala", "rating": 4.8}, {"name": "Dal Tadka"}]}', 'upcoming')
    `, [today, today, today]);

    console.log('✅ Database setup complete! Database: messless_db');

  } catch (err) {
    console.error('❌ Error during database setup:', err);
  } finally {
    await connection.end();
  }
}

setupDatabase();
