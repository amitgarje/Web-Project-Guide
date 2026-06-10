package com.projectguidanceplatform.controllers;

import com.projectguidanceplatform.dao.UserDAO;
import com.projectguidanceplatform.models.User;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import java.io.IOException;
import java.io.PrintWriter;

/**
 * AuthServlet
 * ------------------------------
 * Basic authentication servlet used by the frontend login
 * and signup forms.
 *
 * Supported actions (via request parameter "action"):
 * - signup : create new user and log in
 * - login  : authenticate existing user
 * - logout : clear session
 */
public class AuthServlet extends HttpServlet {

    private final UserDAO userDAO = new UserDAO();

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
            case "signup":
                handleSignup(request, response);
                break;
            case "login":
                handleLogin(request, response);
                break;
            case "logout":
                handleLogout(request, response);
                break;
            default:
                writeJson(response, false, "Unsupported action: " + action);
        }
    }

    /**
     * Handle signup: create a new user and start a session.
     */
    private void handleSignup(HttpServletRequest request, HttpServletResponse response) throws IOException {
        String name = request.getParameter("name");
        String email = request.getParameter("email");
        String password = request.getParameter("password");

        if (isEmpty(name) || isEmpty(email) || isEmpty(password)) {
            writeJson(response, false, "All fields are required");
            return;
        }

        if (userDAO.emailExists(email)) {
            writeJson(response, false, "An account with this email already exists");
            return;
        }

        // For simplicity we store password as plain text.
        // In a real application you MUST hash passwords.
        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setPasswordHash(password);
        user.setBio("");
        user.setProfilePhotoUrl("");
        user.setLinkedinUrl("");

        int newId = userDAO.createUser(user);
        if (newId <= 0) {
            writeJson(response, false, "Could not create user. Please try again.");
            return;
        }

        user.setId(newId);

        HttpSession session = request.getSession(true);
        session.setAttribute("userId", newId);
        session.setAttribute("userName", user.getName());
        session.setAttribute("userEmail", user.getEmail());

        writeJson(response, true, "Signup successful");
    }

    /**
     * Handle login: authenticate user by email & password.
     */
    private void handleLogin(HttpServletRequest request, HttpServletResponse response) throws IOException {
        String email = request.getParameter("email");
        String password = request.getParameter("password");

        if (isEmpty(email) || isEmpty(password)) {
            writeJson(response, false, "Email and password are required");
            return;
        }

        User user = userDAO.authenticate(email, password);
        if (user == null) {
            writeJson(response, false, "Invalid email or password");
            return;
        }

        HttpSession session = request.getSession(true);
        session.setAttribute("userId", user.getId());
        session.setAttribute("userName", user.getName());
        session.setAttribute("userEmail", user.getEmail());

        writeJson(response, true, "Login successful");
    }

    /**
     * Handle logout: invalidate the current session.
     */
    private void handleLogout(HttpServletRequest request, HttpServletResponse response) throws IOException {
        HttpSession session = request.getSession(false);
        if (session != null) {
            session.invalidate();
        }
        writeJson(response, true, "Logged out");
    }

    /**
     * Helper to write a very small JSON response.
     */
    private void writeJson(HttpServletResponse response, boolean success, String message) throws IOException {
        try (PrintWriter out = response.getWriter()) {
            // Simple manual JSON (no external libraries)
            String json = "{" +
                    "\"success\":" + success + "," +
                    "\"message\":\"" + escapeForJson(message) + "\"" +
                    "}";
            out.print(json);
            out.flush();
        }
    }

    private boolean isEmpty(String value) {
        return value == null || value.trim().isEmpty();
    }

    /**
     * Very small helper to escape quotes and backslashes in JSON strings.
     */
    private String escapeForJson(String input) {
        if (input == null) {
            return "";
        }
        return input.replace("\\", "\\\\").replace("\"", "\\\"");
    }
}
