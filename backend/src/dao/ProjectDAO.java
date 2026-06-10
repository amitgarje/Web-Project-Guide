package com.projectguidanceplatform.dao;

import com.projectguidanceplatform.models.Project;
import com.projectguidanceplatform.utils.DBConnection;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.List;

/**
 * ProjectDAO
 * ------------------------------
 * Handles basic project CRUD operations plus storing
 * simple feature lists used during customization.
 */
public class ProjectDAO {

    /**
     * Insert a new project (user idea or curated).
     * Returns generated project id or -1 if something fails.
     */
    public int createProject(Project project) {
        String sql = "INSERT INTO projects (user_id, title, description, problem_explanation, real_life_example, " +
                     "technology, total_days, status, is_public, created_at) " +
                     "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql, PreparedStatement.RETURN_GENERATED_KEYS)) {

            ps.setInt(1, project.getOwnerId());
            ps.setString(2, project.getTitle());
            ps.setString(3, project.getDescription());
            ps.setString(4, project.getProblemExplanation());
            ps.setString(5, project.getRealLifeExample());
            ps.setString(6, project.getTechnology());
            ps.setInt(7, project.getTotalDays());
            ps.setString(8, project.getStatus());
            ps.setBoolean(9, project.isPublic());

            int affected = ps.executeUpdate();
            if (affected == 0) {
                return -1;
            }

            try (ResultSet rs = ps.getGeneratedKeys()) {
                if (rs.next()) {
                    return rs.getInt(1);
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return -1;
    }

    /**
     * Fetch a single project by id (used when loading details).
     */
    public Project getProjectById(int id) {
        String sql = "SELECT id, user_id, title, description, problem_explanation, real_life_example, " +
                     "technology, total_days, status, is_public, created_at FROM projects WHERE id = ?";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setInt(1, id);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    return mapRowToProject(rs);
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return null;
    }

    /**
     * List all projects owned by a specific user.
     */
    public List<Project> getProjectsByUser(int userId) {
        List<Project> list = new ArrayList<>();
        String sql = "SELECT id, user_id, title, description, problem_explanation, real_life_example, " +
                     "technology, total_days, status, is_public, created_at FROM projects WHERE user_id = ? ORDER BY created_at DESC";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setInt(1, userId);
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    list.add(mapRowToProject(rs));
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return list;
    }

    /**
     * List completed projects that are marked as public.
     * Used for the sharing/motivation section.
     */
    public List<Project> getPublicCompletedProjects() {
        List<Project> list = new ArrayList<>();
        String sql = "SELECT id, user_id, title, description, problem_explanation, real_life_example, " +
                     "technology, total_days, status, is_public, created_at " +
                     "FROM projects WHERE status = 'completed' AND is_public = 1 ORDER BY created_at DESC";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    list.add(mapRowToProject(rs));
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return list;
    }

    /**
     * Mark a project as completed.
     */
    public boolean markProjectCompleted(int projectId) {
        String sql = "UPDATE projects SET status = 'completed' WHERE id = ?";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setInt(1, projectId);
            int affected = ps.executeUpdate();
            return affected > 0;
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return false;
    }

    /**
     * Save a single feature for a project (called during customization).
     */
    public void insertFeature(int projectId, String featureName, boolean isDefault) {
        String sql = "INSERT INTO project_features (project_id, feature_name, is_default) VALUES (?, ?, ?)";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setInt(1, projectId);
            ps.setString(2, featureName);
            ps.setBoolean(3, isDefault);
            ps.executeUpdate();
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    /**
     * Helper method to convert a ResultSet row into a Project object.
     */
    private Project mapRowToProject(ResultSet rs) throws SQLException {
        Project p = new Project();
        p.setId(rs.getInt("id"));
        p.setOwnerId(rs.getInt("user_id"));
        p.setTitle(rs.getString("title"));
        p.setDescription(rs.getString("description"));
        p.setProblemExplanation(rs.getString("problem_explanation"));
        p.setRealLifeExample(rs.getString("real_life_example"));
        p.setTechnology(rs.getString("technology"));
        p.setTotalDays(rs.getInt("total_days"));
        p.setStatus(rs.getString("status"));
        p.setPublic(rs.getBoolean("is_public"));
        Timestamp ts = rs.getTimestamp("created_at");
        if (ts != null) {
            p.setCreatedAt(ts.toLocalDateTime());
        }
        return p;
    }
}
