-- =============================================
-- Project Guidance Platform - Database Schema
-- Step 1: Placeholder for future implementation
-- =============================================

/*
 * This file will contain the complete database schema
 * in future steps (Step 3: MySQL Integration)
 * 
 * Planned Tables:
 * - users
 * - projects
 * - tech_stacks
 * - project_comparisons
 * - user_progress
 * - resources
 */

-- Database Creation (Step 3)
-- CREATE DATABASE IF NOT EXISTS project_guidance_platform;
-- USE project_guidance_platform;

-- =============================================
-- USERS TABLE (Planned for Step 3)
-- =============================================
/*
CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('student', 'mentor', 'admin') DEFAULT 'student',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    is_active BOOLEAN DEFAULT TRUE
);
*/

-- =============================================
-- PROJECTS TABLE (Planned for Step 3)
-- =============================================
/*
CREATE TABLE projects (
    project_id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    difficulty_level ENUM('beginner', 'intermediate', 'advanced') NOT NULL,
    category ENUM('real-world', 'hackathon') NOT NULL,
    estimated_duration VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
*/

-- =============================================
-- TECH_STACKS TABLE (Planned for Step 3)
-- =============================================
/*
CREATE TABLE tech_stacks (
    tech_stack_id INT PRIMARY KEY AUTO_INCREMENT,
    project_id INT NOT NULL,
    technology_name VARCHAR(100) NOT NULL,
    category ENUM('frontend', 'backend', 'database', 'other') NOT NULL,
    reasoning TEXT,
    FOREIGN KEY (project_id) REFERENCES projects(project_id) ON DELETE CASCADE
);
*/

-- =============================================
-- PROJECT_TAGS TABLE (Planned for Step 3)
-- =============================================
/*
CREATE TABLE project_tags (
    tag_id INT PRIMARY KEY AUTO_INCREMENT,
    project_id INT NOT NULL,
    tag_name VARCHAR(50) NOT NULL,
    FOREIGN KEY (project_id) REFERENCES projects(project_id) ON DELETE CASCADE
);
*/

-- =============================================
-- USER_PROJECT_COMPARISONS TABLE (Planned for Step 3)
-- =============================================
/*
CREATE TABLE user_project_comparisons (
    comparison_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    project1_id INT NOT NULL,
    project2_id INT NOT NULL,
    comparison_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (project1_id) REFERENCES projects(project_id) ON DELETE CASCADE,
    FOREIGN KEY (project2_id) REFERENCES projects(project_id) ON DELETE CASCADE
);
*/

-- =============================================
-- USER_PROGRESS TABLE (Planned for Step 4)
-- =============================================
/*
CREATE TABLE user_progress (
    progress_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    project_id INT NOT NULL,
    status ENUM('not_started', 'in_progress', 'completed') DEFAULT 'not_started',
    started_at TIMESTAMP NULL,
    completed_at TIMESTAMP NULL,
    notes TEXT,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (project_id) REFERENCES projects(project_id) ON DELETE CASCADE
);
*/

-- =============================================
-- RESOURCES TABLE (Planned for Step 5)
-- =============================================
/*
CREATE TABLE resources (
    resource_id INT PRIMARY KEY AUTO_INCREMENT,
    project_id INT NOT NULL,
    resource_type ENUM('documentation', 'tutorial', 'video', 'github') NOT NULL,
    title VARCHAR(200) NOT NULL,
    url TEXT NOT NULL,
    description TEXT,
    FOREIGN KEY (project_id) REFERENCES projects(project_id) ON DELETE CASCADE
);
*/

-- =============================================
-- INDEXES (Planned for Step 3)
-- =============================================
/*
CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_project_category ON projects(category);
CREATE INDEX idx_project_difficulty ON projects(difficulty_level);
CREATE INDEX idx_tech_stack_project ON tech_stacks(project_id);
CREATE INDEX idx_user_progress ON user_progress(user_id, project_id);
*/

-- =============================================
-- SAMPLE DATA (For testing in Step 3)
-- =============================================
/*
-- Insert sample projects
INSERT INTO projects (title, description, difficulty_level, category) VALUES
('Smart Attendance System', 'Build an automated attendance system using face recognition or QR codes.', 'intermediate', 'real-world'),
('Online Quiz Platform', 'Create a web-based quiz application with timer functionality.', 'beginner', 'real-world'),
('Medicine Delivery App', 'Build a mobile app for ordering medicines with real-time tracking.', 'intermediate', 'hackathon');

-- Insert sample tech stacks
INSERT INTO tech_stacks (project_id, technology_name, category, reasoning) VALUES
(1, 'Python (OpenCV)', 'backend', 'Robust face detection capabilities'),
(1, 'MySQL', 'database', 'Reliable data storage for attendance records'),
(2, 'React.js', 'frontend', 'Interactive UI for quiz interface'),
(2, 'Node.js + Express', 'backend', 'Efficient real-time handling');
*/

-- =============================================
-- END OF PLACEHOLDER SCHEMA
-- This file will be expanded in future steps
-- =============================================
