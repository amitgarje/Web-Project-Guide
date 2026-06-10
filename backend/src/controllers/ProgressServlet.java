package com.projectguidanceplatform.controllers;

import com.projectguidanceplatform.dao.ProgressDAO;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import java.io.IOException;
import java.io.PrintWriter;

/**
 * ProgressServlet
 * ------------------------------
 * Minimal servlet that lets the frontend store stage-based
 * progress information for a project.
 *
 * Supported POST action:
 * - updateStage : update current stage and completion percent
 */
public class ProgressServlet extends HttpServlet {

    private final ProgressDAO progressDAO = new ProgressDAO();

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        request.setCharacterEncoding("UTF-8");
        response.setContentType("application/json;charset=UTF-8");

        String action = request.getParameter("action");
        if (!"updateStage".equals(action)) {
            writeJson(response, false, "Unsupported action");
            return;
        }

        HttpSession session = request.getSession(false);
        if (session == null || session.getAttribute("userId") == null) {
            writeJson(response, false, "You must be logged in to update progress.");
            return;
        }

        String projectIdStr = request.getParameter("projectId");
        String stageName = request.getParameter("stageName");
        String completionStr = request.getParameter("completionPercent");
        String totalDaysStr = request.getParameter("totalDays");
        String daysSpentStr = request.getParameter("daysSpent");

        int projectId;
        int completionPercent = 0;
        int totalDays = 0;
        int daysSpent = 0;

        try {
            projectId = Integer.parseInt(projectIdStr);
        } catch (NumberFormatException e) {
            writeJson(response, false, "Invalid project id");
            return;
        }

        try {
            if (completionStr != null) {
                completionPercent = Integer.parseInt(completionStr);
            }
        } catch (NumberFormatException ignored) {
        }

        try {
            if (totalDaysStr != null) {
                totalDays = Integer.parseInt(totalDaysStr);
            }
        } catch (NumberFormatException ignored) {
        }

        try {
            if (daysSpentStr != null) {
                daysSpent = Integer.parseInt(daysSpentStr);
            }
        } catch (NumberFormatException ignored) {
        }

        if (stageName == null || stageName.trim().isEmpty()) {
            stageName = "Unknown";
        }

        progressDAO.upsertProgress(projectId, stageName, completionPercent, totalDays, daysSpent);
        writeJson(response, true, "Progress updated");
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
