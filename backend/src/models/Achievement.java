package com.projectguidanceplatform.models;

import java.io.Serializable;
import java.time.LocalDateTime;

/**
 * Achievement model
 * ------------------------------
 * Stores a simple record generated when a student finishes
 * a project (for profile & motivation).
 */
public class Achievement implements Serializable {
    private int id;
    private int userId;
    private int projectId;
    private String title;
    private String description;
    private LocalDateTime createdAt;

    public Achievement() {
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public int getUserId() {
        return userId;
    }

    public void setUserId(int userId) {
        this.userId = userId;
    }

    public int getProjectId() {
        return projectId;
    }

    public void setProjectId(int projectId) {
        this.projectId = projectId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
