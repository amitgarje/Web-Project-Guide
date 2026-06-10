package com.projectguidanceplatform.controllers;

import com.projectguidanceplatform.dao.ProgressDAO;
import com.projectguidanceplatform.dao.ProjectDAO;
import com.projectguidanceplatform.dao.UserDAO;
import com.projectguidanceplatform.models.Achievement;
import com.projectguidanceplatform.models.Project;
import com.projectguidanceplatform.models.User;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

/**
 * ProfileServlet
 * ------------------------------
 * Returns basic profile information for the logged-in user
 * (bio, links, ongoing projects, completed projects,
 * achievements). Also allows updating simple profile fields.
 */
public class ProfileServlet extends HttpServlet {

    private final UserDAO userDAO = new UserDAO();
    private final ProjectDAO projectDAO = new ProjectDAO();
    private final ProgressDAO progressDAO = new ProgressDAO();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setContentType("application/json;charset=UTF-8");

        HttpSession session = request.getSession(false);
        if (session == null || session.getAttribute("userId") == null) {
            writeJson(response, false, "Not logged in");
            return;
        }

        int userId = (Integer) session.getAttribute("userId");
        User user = userDAO.getUserById(userId);
        if (user == null) {
            writeJson(response, false, "User not found");
            return;
        }

        List<Project> allProjects = projectDAO.getProjectsByUser(userId);
        List<Achievement> achievements = progressDAO.getAchievementsForUser(userId);

        StringBuilder json = new StringBuilder();
        json.append("{\"success\":true,");

        // Profile block
        json.append("\"profile\":{")
                .append("\"name\":\"").append(escapeForJson(user.getName())).append("\",")
                .append("\"email\":\"").append(escapeForJson(user.getEmail())).append("\",")
                .append("\"bio\":\"").append(escapeForJson(defaultString(user.getBio()))).append("\",")
                .append("\"profilePhotoUrl\":\"").append(escapeForJson(defaultString(user.getProfilePhotoUrl()))).append("\",")
                .append("\"linkedinUrl\":\"").append(escapeForJson(defaultString(user.getLinkedinUrl()))).append("\"}");

        // Projects split into ongoing + completed
        json.append(",\"ongoingProjects\":[");
        boolean firstOngoing = true;
        boolean firstCompleted = true;
        StringBuilder completedBuf = new StringBuilder();
        completedBuf.append(",\"completedProjects\":[");

        for (Project p : allProjects) {
            // Progress snapshot (may be null if not updated yet)
            int[] progressData = progressDAO.getProgressForProject(p.getId());
            int completion = 0;
            int totalDays = 0;
            int daysSpent = 0;
            if (progressData != null) {
                completion = progressData[0];
                totalDays = progressData[1];
                daysSpent = progressData[2];
            }
            int remainingDays = Math.max(0, totalDays - daysSpent);

            String block = "{" +
                    "\"id\":" + p.getId() + "," +
                    "\"title\":\"" + escapeForJson(p.getTitle()) + "\"," +
                    "\"technology\":\"" + escapeForJson(defaultString(p.getTechnology())) + "\"," +
                    "\"status\":\"" + escapeForJson(defaultString(p.getStatus())) + "\"," +
                    "\"completionPercent\":" + completion + "," +
                    "\"totalDays\":" + totalDays + "," +
                    "\"daysSpent\":" + daysSpent + "," +
                    "\"remainingDays\":" + remainingDays +
                    "}";

            if ("completed".equalsIgnoreCase(p.getStatus())) {
                if (!firstCompleted) {
                    completedBuf.append(',');
                }
                completedBuf.append(block);
                firstCompleted = false;
            } else {
                if (!firstOngoing) {
                    json.append(',');
                }
                json.append(block);
                firstOngoing = false;
            }
        }
        json.append(']');
        completedBuf.append(']');
        json.append(completedBuf);

        // Achievements
        json.append(",\"achievements\":[");
        for (int i = 0; i < achievements.size(); i++) {
            Achievement a = achievements.get(i);
            if (i > 0) {
                json.append(',');
            }
            json.append('{')
                    .append("\"id\":").append(a.getId()).append(',')
                    .append("\"title\":\"").append(escapeForJson(a.getTitle())).append("\",")
                    .append("\"description\":\"").append(escapeForJson(defaultString(a.getDescription()))).append("\"")
                    .append('}');
        }
        json.append("]}");

        try (PrintWriter out = response.getWriter()) {
            out.print(json.toString());
            out.flush();
        }
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        request.setCharacterEncoding("UTF-8");
        response.setContentType("application/json;charset=UTF-8");

        HttpSession session = request.getSession(false);
        if (session == null || session.getAttribute("userId") == null) {
            writeJson(response, false, "Not logged in");
            return;
        }

        int userId = (Integer) session.getAttribute("userId");
        User user = userDAO.getUserById(userId);
        if (user == null) {
            writeJson(response, false, "User not found");
            return;
        }

        // Read editable fields
        String bio = request.getParameter("bio");
        String linkedin = request.getParameter("linkedinUrl");
        String photo = request.getParameter("profilePhotoUrl");

        user.setBio(bio != null ? bio : "");
        user.setLinkedinUrl(linkedin != null ? linkedin : "");
        user.setProfilePhotoUrl(photo != null ? photo : "");

        boolean ok = userDAO.updateProfile(user);
        if (!ok) {
            writeJson(response, false, "Could not update profile");
        } else {
            writeJson(response, true, "Profile updated");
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

    private String defaultString(String value) {
        return value == null ? "" : value;
    }
}
