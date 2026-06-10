package com.projectguidanceplatform.models;

import java.io.Serializable;
import java.time.LocalDateTime;

/**
 * Roadmap model
 * ------------------------------
 * Stores simple roadmap data generated for a project.
 */
public class Roadmap implements Serializable {
    private int id;
    private int projectId;
    private int totalDays;
    private String technology; // Web / Java / Python / Flutter
    private String summary;    // short text summary of stages
    private LocalDateTime generatedAt;

    public Roadmap() {
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public int getProjectId() {
        return projectId;
    }

    public void setProjectId(int projectId) {
        this.projectId = projectId;
    }

    public int getTotalDays() {
        return totalDays;
    }

    public void setTotalDays(int totalDays) {
        this.totalDays = totalDays;
    }

    public String getTechnology() {
        return technology;
    }

    public void setTechnology(String technology) {
        this.technology = technology;
    }

    public String getSummary() {
        return summary;
    }

    public void setSummary(String summary) {
        this.summary = summary;
    }

    public LocalDateTime getGeneratedAt() {
        return generatedAt;
    }

    public void setGeneratedAt(LocalDateTime generatedAt) {
        this.generatedAt = generatedAt;
    }
}
