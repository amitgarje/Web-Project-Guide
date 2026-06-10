package com.projectguidanceplatform.dao;

import com.projectguidanceplatform.models.User;
import com.projectguidanceplatform.utils.DBConnection;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Timestamp;

/**
 * UserDAO
 * ------------------------------
 * Handles database operations related to users:
 * - Register new user
 * - Authenticate existing user
 * - Load / update profile fields
 */
public class UserDAO {

    /**
     * Insert a new user record.
     * Returns generated user id, or -1 if something goes wrong.
     */
    public int createUser(User user) {
        String sql = "INSERT INTO users (name, email, password_hash, bio, profile_photo_url, linkedin_url, created_at) " +
                     "VALUES (?, ?, ?, ?, ?, ?, NOW())";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql, PreparedStatement.RETURN_GENERATED_KEYS)) {

            ps.setString(1, user.getName());
            ps.setString(2, user.getEmail());
            ps.setString(3, user.getPasswordHash());
            ps.setString(4, user.getBio());
            ps.setString(5, user.getProfilePhotoUrl());
            ps.setString(6, user.getLinkedinUrl());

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
     * Check if a user already exists with the given email.
     */
    public boolean emailExists(String email) {
        String sql = "SELECT id FROM users WHERE email = ?";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, email);
            try (ResultSet rs = ps.executeQuery()) {
                return rs.next();
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return false;
    }

    /**
     * Try to authenticate a user by email + plain password.
     * NOTE: For simplicity this example stores the password as plain text
     * in the database. In a real system you must store a strong hash and
     * verify it instead.
     */
    public User authenticate(String email, String plainPassword) {
        String sql = "SELECT id, name, email, password_hash, bio, profile_photo_url, linkedin_url, created_at " +
                     "FROM users WHERE email = ? AND password_hash = ?";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setString(1, email);
            ps.setString(2, plainPassword);

            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    User user = new User();
                    user.setId(rs.getInt("id"));
                    user.setName(rs.getString("name"));
                    user.setEmail(rs.getString("email"));
                    user.setPasswordHash(rs.getString("password_hash"));
                    user.setBio(rs.getString("bio"));
                    user.setProfilePhotoUrl(rs.getString("profile_photo_url"));
                    user.setLinkedinUrl(rs.getString("linkedin_url"));
                    Timestamp createdTs = rs.getTimestamp("created_at");
                    if (createdTs != null) {
                        user.setCreatedAt(createdTs.toLocalDateTime());
                    }
                    return user;
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return null;
    }

    /**
     * Load a user by primary key.
     */
    public User getUserById(int id) {
        String sql = "SELECT id, name, email, password_hash, bio, profile_photo_url, linkedin_url, created_at " +
                     "FROM users WHERE id = ?";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setInt(1, id);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    User user = new User();
                    user.setId(rs.getInt("id"));
                    user.setName(rs.getString("name"));
                    user.setEmail(rs.getString("email"));
                    user.setPasswordHash(rs.getString("password_hash"));
                    user.setBio(rs.getString("bio"));
                    user.setProfilePhotoUrl(rs.getString("profile_photo_url"));
                    user.setLinkedinUrl(rs.getString("linkedin_url"));
                    Timestamp createdTs = rs.getTimestamp("created_at");
                    if (createdTs != null) {
                        user.setCreatedAt(createdTs.toLocalDateTime());
                    }
                    return user;
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return null;
    }

    /**
     * Update editable profile fields: bio, profile photo, LinkedIn.
     */
    public boolean updateProfile(User user) {
        String sql = "UPDATE users SET bio = ?, profile_photo_url = ?, linkedin_url = ? WHERE id = ?";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setString(1, user.getBio());
            ps.setString(2, user.getProfilePhotoUrl());
            ps.setString(3, user.getLinkedinUrl());
            ps.setInt(4, user.getId());

            int affected = ps.executeUpdate();
            return affected > 0;
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return false;
    }
}
