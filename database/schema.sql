-- =============================================
-- Project Guidance Platform - Database Schema
-- Production-ready baseline for Java + MySQL backend
-- =============================================

-- Create database (run once, adjust character set if needed)
CREATE DATABASE IF NOT EXISTS project_guidance_platform
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE project_guidance_platform;

-- =============================================
-- USERS TABLE
-- Stores student accounts and basic profile info
-- =============================================

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    bio TEXT NULL,
    profile_photo_url VARCHAR(255) NULL,
    linkedin_url VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =============================================
-- PROJECTS TABLE
-- Idea + execution record for each user project
-- =============================================

CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    problem_explanation TEXT NULL,
    real_life_example TEXT NULL,
    technology ENUM('Web','Java','Python','Flutter') DEFAULT 'Web',
    total_days INT DEFAULT 7,
    status ENUM('ongoing','completed') DEFAULT 'ongoing',
    is_public TINYINT(1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_projects_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE
);

-- =============================================
-- PROJECT_FEATURES TABLE
-- Default and custom features chosen during customization
-- =============================================

CREATE TABLE IF NOT EXISTS project_features (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    feature_name VARCHAR(255) NOT NULL,
    is_default TINYINT(1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_features_project
        FOREIGN KEY (project_id) REFERENCES projects(id)
        ON DELETE CASCADE
);

-- =============================================
-- ROADMAPS TABLE
-- Stores a short roadmap summary per project/technology
-- =============================================

CREATE TABLE IF NOT EXISTS roadmaps (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    total_days INT NOT NULL,
    technology ENUM('Web','Java','Python','Flutter') NOT NULL,
    summary TEXT NOT NULL,
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_roadmaps_project
        FOREIGN KEY (project_id) REFERENCES projects(id)
        ON DELETE CASCADE
);

-- =============================================
-- PROGRESS TABLE
-- Stage-based progress information per project
-- =============================================

CREATE TABLE IF NOT EXISTS progress (
    project_id INT NOT NULL,
    current_stage VARCHAR(100) NOT NULL,
    completion_percent INT DEFAULT 0,
    total_days INT DEFAULT 0,
    days_spent INT DEFAULT 0,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (project_id),
    CONSTRAINT fk_progress_project
        FOREIGN KEY (project_id) REFERENCES projects(id)
        ON DELETE CASCADE
);

-- =============================================
-- ACHIEVEMENTS TABLE
-- Created when a student completes a project
-- =============================================

CREATE TABLE IF NOT EXISTS achievements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    project_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_achievements_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_achievements_project
        FOREIGN KEY (project_id) REFERENCES projects(id)
        ON DELETE CASCADE
);

-- =============================================
-- INDEXES FOR PERFORMANCE
-- =============================================

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_projects_user ON projects(user_id);
CREATE INDEX IF NOT EXISTS idx_projects_status_public ON projects(status, is_public);
CREATE INDEX IF NOT EXISTS idx_features_project ON project_features(project_id);
CREATE INDEX IF NOT EXISTS idx_achievements_user ON achievements(user_id);

-- =============================================
-- SAMPLE STARTER DATA (optional for testing)
-- Comment out if you do not want default rows
-- =============================================

-- Example student account (password = demo123)
INSERT INTO users (name, email, password_hash)
VALUES ('Demo Student', 'student@example.com', 'demo123')
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- Example public completed project (for sharing section)
INSERT INTO projects (user_id, title, description, problem_explanation, real_life_example, technology, total_days, status, is_public)
SELECT id, 'Sample Online Quiz Platform',
       'Create a quiz platform with timer and basic analytics.',
       'Many colleges need simple quiz tools for internal tests.',
       'Think of internal class tests where teachers manually check answers.',
       'Web', 7, 'completed', 1
FROM users
WHERE email = 'student@example.com'
LIMIT 1;
