package com.projectguidanceplatform.dao;

import com.projectguidanceplatform.models.Achievement;
import com.projectguidanceplatform.utils.DBConnection;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.List;

/**
 * ProgressDAO
 * ------------------------------
 * Manages simple progress tracking for a project as well as
 * storing and reading achievements.
 */
public class ProgressDAO {

    /**
     * Upsert-style method to update progress for a project.
     * If there is no row yet, it will insert one.
     */
    public void upsertProgress(int projectId, String currentStage, int completionPercent, int totalDays, int daysSpent) {
        String sql = "INSERT INTO progress (project_id, current_stage, completion_percent, total_days, days_spent, last_updated) " +
                     "VALUES (?, ?, ?, ?, ?, NOW()) " +
                     "ON DUPLICATE KEY UPDATE current_stage = VALUES(current_stage), completion_percent = VALUES(completion_percent), " +
                     "total_days = VALUES(total_days), days_spent = VALUES(days_spent), last_updated = NOW()";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setInt(1, projectId);
            ps.setString(2, currentStage);
            ps.setInt(3, completionPercent);
            ps.setInt(4, totalDays);
            ps.setInt(5, daysSpent);

            ps.executeUpdate();
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    /**
     * Create a new achievement when a project is completed.
     */
    public void insertAchievement(Achievement achievement) {
        String sql = "INSERT INTO achievements (user_id, project_id, title, description, created_at) " +
                     "VALUES (?, ?, ?, ?, NOW())";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setInt(1, achievement.getUserId());
            ps.setInt(2, achievement.getProjectId());
            ps.setString(3, achievement.getTitle());
            ps.setString(4, achievement.getDescription());

            ps.executeUpdate();
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    /**
     * Read progress row for a specific project.
     * Returns an int array: [completionPercent, totalDays, daysSpent]
     * or null if no progress has been stored yet.
     */
    public int[] getProgressForProject(int projectId) {
        String sql = "SELECT completion_percent, total_days, days_spent FROM progress WHERE project_id = ?";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setInt(1, projectId);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    int completion = rs.getInt("completion_percent");
                    int total = rs.getInt("total_days");
                    int spent = rs.getInt("days_spent");
                    return new int[] { completion, total, spent };
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return null;
    }

    /**
     * Get all achievements for a given user.
     */
    public List<Achievement> getAchievementsForUser(int userId) {
        List<Achievement> list = new ArrayList<>();
        String sql = "SELECT id, user_id, project_id, title, description, created_at " +
                     "FROM achievements WHERE user_id = ? ORDER BY created_at DESC";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setInt(1, userId);
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    Achievement a = new Achievement();
                    a.setId(rs.getInt("id"));
                    a.setUserId(rs.getInt("user_id"));
                    a.setProjectId(rs.getInt("project_id"));
                    a.setTitle(rs.getString("title"));
                    a.setDescription(rs.getString("description"));
                    Timestamp ts = rs.getTimestamp("created_at");
                    if (ts != null) {
                        a.setCreatedAt(ts.toLocalDateTime());
                    }
                    list.add(a);
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return list;
    }
}
