-- Create database
CREATE DATABASE IF NOT EXISTS task_manager_db;
USE task_manager_db;

-- Users table
CREATE TABLE IF NOT EXISTS Users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tasks table
CREATE TABLE IF NOT EXISTS Tasks (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  priority ENUM('Low', 'Medium', 'High') DEFAULT 'Medium',
  dueDate DATETIME,
  completed BOOLEAN DEFAULT FALSE,
  userId INT NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES Users(id) ON DELETE CASCADE,
  INDEX idx_user_completed (userId, completed),
  INDEX idx_user_duedate (userId, dueDate),
  INDEX idx_user_priority (userId, priority),
  INDEX idx_user_created (userId, createdAt)
);

-- Sample data (optional)
INSERT INTO Users (name, email, password) VALUES 
('Demo User', 'demo@example.com', '$2a$12$YourHashedPasswordHere');

INSERT INTO Tasks (title, description, priority, dueDate, userId) VALUES 
('Complete project documentation', 'Write comprehensive documentation for the task manager app including setup, usage, and API reference', 'High', DATE_ADD(NOW(), INTERVAL 2 DAY), 1),
('Review pull requests', 'Review and merge pending PRs from the team', 'Medium', DATE_ADD(NOW(), INTERVAL 1 DAY), 1),
('Update dependencies', 'Update all npm packages to latest stable versions', 'Low', DATE_ADD(NOW(), INTERVAL 5 DAY), 1),
('Design new UI components', 'Create new reusable UI components for the dashboard', 'Medium', DATE_ADD(NOW(), INTERVAL 3 DAY), 1);