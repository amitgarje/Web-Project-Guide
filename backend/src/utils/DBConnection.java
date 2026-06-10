package com.projectguidanceplatform.utils;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

/**
 * DBConnection
 * ------------------------------
 * Simple JDBC helper class that provides a reusable method
 * for opening connections to the MySQL database.
 *
 * NOTE FOR STUDENTS:
 * - Update the DB_URL, DB_USER and DB_PASSWORD constants
 * so they match your local MySQL setup.
 * - In a real production system you would NEVER hard-code
 * credentials inside the source code.
 */
public class DBConnection {

    // TODO: Change these values according to your local MySQL configuration
    private static final String DB_URL = "jdbc:mysql://localhost:3306/project_guidance_platform?useSSL=false&serverTimezone=UTC";
    private static final String DB_USER = "root"; // <-- replace with your MySQL username
    private static final String DB_PASSWORD = "root"; // <-- replace with your MySQL password

    static {
        try {
            // Load MySQL JDBC driver (Connector/J 8.x)
            Class.forName("com.mysql.cj.jdbc.Driver");
        } catch (ClassNotFoundException e) {
            // If the driver is missing, print an error to server logs
            e.printStackTrace();
        }
    }

    /**
     * Returns a new JDBC Connection.
     * Caller is responsible for closing the connection.
     */
    public static Connection getConnection() throws SQLException {
        return DriverManager.getConnection(DB_URL, DB_USER, DB_PASSWORD);
    }
}
