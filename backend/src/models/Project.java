package com.projectguidanceplatform.models;

import java.io.Serializable;
import java.time.LocalDateTime;

/**
 * Project model
 * ------------------------------
 * Represents a project idea (existing or user-added).
 */
public class Project implements Serializable {
    private int id;
    private int ownerId; // user who created/owns this project
    private String title;
    private String description;
    private String problemExplanation;
    private String realLifeExample;
    private String technology; // Web / Java / Python / Flutter
    private int totalDays;
    private String status; // ongoing / completed
    private boolean isPublic; // visible to other students
    private LocalDateTime createdAt;

    public Project() {
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public int getOwnerId() {
        return ownerId;
    }

    public void setOwnerId(int ownerId) {
        this.ownerId = ownerId;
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

    public String getProblemExplanation() {
        return problemExplanation;
    }

    public void setProblemExplanation(String problemExplanation) {
        this.problemExplanation = problemExplanation;
    }

    public String getRealLifeExample() {
        return realLifeExample;
    }

    public void setRealLifeExample(String realLifeExample) {
        this.realLifeExample = realLifeExample;
    }

    public String getTechnology() {
        return technology;
    }

    public void setTechnology(String technology) {
        this.technology = technology;
    }

    public int getTotalDays() {
        return totalDays;
    }

    public void setTotalDays(int totalDays) {
        this.totalDays = totalDays;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public boolean isPublic() {
        return isPublic;
    }

    public void setPublic(boolean aPublic) {
        isPublic = aPublic;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
