package com.projectguidanceplatform.controllers;

import com.projectguidanceplatform.dao.ProjectDAO;
import com.projectguidanceplatform.dao.ProgressDAO;
import com.projectguidanceplatform.models.Achievement;
import com.projectguidanceplatform.models.Project;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

/**
 * ProjectServlet
 * ------------------------------
 * Basic project-related operations:
 * - Add a new idea / create project
 * - Save customized features
 * - Mark project as completed (and create achievement)
 * - List public completed projects for motivation
 */
public class ProjectServlet extends HttpServlet {

    private final ProjectDAO projectDAO = new ProjectDAO();
    private final ProgressDAO progressDAO = new ProgressDAO();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setContentType("application/json;charset=UTF-8");
        String action = request.getParameter("action");

        if ("publicCompleted".equals(action)) {
            handlePublicCompleted(request, response);
        } else {
            writeJson(response, false, "Unsupported or missing action");
        }
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        request.setCharacterEncoding("UTF-8");
        response.setContentType("application/json;charset=UTF-8");

        String action = request.getParameter("action");
        if (action == null) {
            writeJson(response, false, "Missing action parameter");
            return;
        }

        switch (action) {
            case "addIdea":
                handleAddIdea(request, response);
                break;
            case "complete":
                handleCompleteProject(request, response);
                break;
            default:
                writeJson(response, false, "Unsupported action: " + action);
        }
    }

    /**
     * Handle adding a new project idea (from Customize or Add Idea UI).
     */
    private void handleAddIdea(HttpServletRequest request, HttpServletResponse response) throws IOException {
        HttpSession session = request.getSession(false);
        if (session == null || session.getAttribute("userId") == null) {
            writeJson(response, false, "You must be logged in to create a project.");
            return;
        }

        int userId = (Integer) session.getAttribute("userId");

        String title = request.getParameter("title");
        String description = request.getParameter("description");
        String problemExplanation = request.getParameter("problemExplanation");
        String realLifeExample = request.getParameter("realLifeExample");
        String technology = request.getParameter("technology");
        String daysStr = request.getParameter("totalDays");
        String isPublicStr = request.getParameter("isPublic");

        if (title == null || title.trim().isEmpty()) {
            writeJson(response, false, "Project title is required");
            return;
        }

        int totalDays = 7;
        try {
            if (daysStr != null) {
                totalDays = Integer.parseInt(daysStr);
            }
        } catch (NumberFormatException ignored) {
        }

        boolean isPublic = "true".equalsIgnoreCase(isPublicStr) || "1".equals(isPublicStr);

        Project project = new Project();
        project.setOwnerId(userId);
        project.setTitle(title);
        project.setDescription(description != null ? description : "");
        project.setProblemExplanation(problemExplanation != null ? problemExplanation : "");
        project.setRealLifeExample(realLifeExample != null ? realLifeExample : "");
        project.setTechnology(technology != null ? technology : "Web");
        project.setTotalDays(totalDays);
        project.setStatus("ongoing");
        project.setPublic(isPublic);

        int projectId = projectDAO.createProject(project);
        if (projectId <= 0) {
            writeJson(response, false, "Could not save project. Please try again.");
            return;
        }

        // Save features if any were submitted (multiple feature[] params)
        String[] defaultFeatures = request.getParameterValues("defaultFeature");
        if (defaultFeatures != null) {
            for (String f : defaultFeatures) {
                if (f != null && !f.trim().isEmpty()) {
                    projectDAO.insertFeature(projectId, f.trim(), true);
                }
            }
        }
        String[] customFeatures = request.getParameterValues("customFeature");
        if (customFeatures != null) {
            for (String f : customFeatures) {
                if (f != null && !f.trim().isEmpty()) {
                    projectDAO.insertFeature(projectId, f.trim(), false);
                }
            }
        }

        // Return project id so the frontend can continue with roadmap & progress
        try (PrintWriter out = response.getWriter()) {
            String json = "{" +
                    "\"success\":true," +
                    "\"projectId\":" + projectId + "," +
                    "\"message\":\"" + escapeForJson("Project created with id " + projectId) + "\"" +
                    "}";
            out.print(json);
            out.flush();
        }
    }

    /**
     * Handle marking a project as completed and generating an achievement.
     */
    private void handleCompleteProject(HttpServletRequest request, HttpServletResponse response) throws IOException {
        HttpSession session = request.getSession(false);
        if (session == null || session.getAttribute("userId") == null) {
            writeJson(response, false, "You must be logged in to mark completion.");
            return;
        }

        int userId = (Integer) session.getAttribute("userId");

        String projectIdStr = request.getParameter("projectId");
        if (projectIdStr == null) {
            writeJson(response, false, "Missing projectId");
            return;
        }

        int projectId;
        try {
            projectId = Integer.parseInt(projectIdStr);
        } catch (NumberFormatException e) {
            writeJson(response, false, "Invalid projectId");
            return;
        }

        boolean ok = projectDAO.markProjectCompleted(projectId);
        if (!ok) {
            writeJson(response, false, "Could not mark project as completed.");
            return;
        }

        // Create a simple achievement record
        Achievement achievement = new Achievement();
        achievement.setUserId(userId);
        achievement.setProjectId(projectId);
        achievement.setTitle("Project Completed");
        achievement.setDescription("You successfully completed project ID " + projectId + ". Great job!");
        progressDAO.insertAchievement(achievement);

        writeJson(response, true, "Project marked as completed and achievement stored.");
    }

    /**
     * Return a very small JSON list of public completed projects.
     */
    private void handlePublicCompleted(HttpServletRequest request, HttpServletResponse response) throws IOException {
        List<Project> projects = projectDAO.getPublicCompletedProjects();

        StringBuilder json = new StringBuilder();
        json.append("{\"success\":true,\"projects\":[");
        for (int i = 0; i < projects.size(); i++) {
            Project p = projects.get(i);
            if (i > 0) {
                json.append(',');
            }
            json.append('{')
                    .append("\"id\":").append(p.getId()).append(',')
                    .append("\"title\":\"").append(escapeForJson(p.getTitle())).append("\",")
                    .append("\"description\":\"").append(escapeForJson(p.getDescription())).append("\",")
                    .append("\"technology\":\"").append(escapeForJson(p.getTechnology())).append("\"")
                    .append('}');
        }
        json.append("]}");

        try (PrintWriter out = response.getWriter()) {
            out.print(json.toString());
            out.flush();
        }
    }

    private void writeJson(HttpServletResponse response, boolean success, String message) throws IOException {
        try (PrintWriter out = response.getWriter()) {
            String json = "{" +
                    "\"success\":" + success + "," +
                    "\"message\":\"" + escapeForJson(message) + "\"" +
                    "}";
            out.print(json);
            out.flush();
        }
    }

    private String escapeForJson(String input) {
        if (input == null) {
            return "";
        }
        return input.replace("\\", "\\\\").replace("\"", "\\\"");
    }
}
