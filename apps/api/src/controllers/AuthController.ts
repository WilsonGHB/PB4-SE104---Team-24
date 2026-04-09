import { Request, Response } from "express";
import { DatabaseService } from "../services/DatabaseService";
import * as bcrypt from "bcrypt";

export class AuthController {
    private databaseService: DatabaseService;

    constructor() {
        this.databaseService = new DatabaseService();
    }

    public async register(req: Request, res: Response): Promise<void> {
        try {
            const { username, email, password, first_name, last_name } = req.body;

            // Basic validation
            if (!username || !email || !password || !first_name || !last_name) {
                res.status(400).json({ 
                    success: false, 
                    message: "Alle verplichte velden zijn ingevuld" 
                });
                return;
            }

            const connection = await this.databaseService.openConnection();

            try {
                // Check if username already exists
                const existingUser = await this.databaseService.query(
                    connection,
                    "SELECT user_id FROM user WHERE username = ? OR email = ?",
                    [username, email]
                );

                if (Array.isArray(existingUser) && existingUser.length > 0) {
                    res.status(409).json({ 
                        success: false, 
                        message: "Gebruikersnaam of e-mailadres is al in gebruik" 
                    });
                    return;
                }

                // Hash password
                const hashedPassword = await bcrypt.hash(password, 10);

                // Insert new user
                const result = await this.databaseService.query(
                    connection,
                    "INSERT INTO user (username, email, password, first_name, last_name) VALUES (?, ?, ?, ?, ?)",
                    [username, email, hashedPassword, first_name, last_name]
                );

                res.status(201).json({
                    success: true,
                    message: "Registratie succesvol! Je kunt nu inloggen.",
                    user: {
                        user_id: (result as any).insertId,
                        username,
                        email,
                        first_name,
                        last_name
                    }
                });

            } finally {
                connection.release();
            }

        } catch (error) {
            console.error("Registration error:", error);
            res.status(500).json({ 
                success: false, 
                message: "Er is een technische fout opgetreden. Probeer het opnieuw." 
            });
        }
    }

    public async login(req: Request, res: Response): Promise<void> {
        try {
            const { username, password } = req.body;

            if (!username || !password) {
                res.status(400).json({ 
                    success: false, 
                    message: "Gebruikersnaam en wachtwoord zijn verplicht" 
                });
                return;
            }

            const connection = await this.databaseService.openConnection();

            try {
                // Find user by username or email
                const users = await this.databaseService.query(
                    connection,
                    "SELECT user_id, username, email, password, first_name, last_name FROM user WHERE username = ? OR email = ?",
                    [username, username]
                );

                if (!Array.isArray(users) || users.length === 0) {
                    res.status(401).json({ 
                        success: false, 
                        message: "Ongeldige gebruikersnaam of wachtwoord" 
                    });
                    return;
                }

                const user = users[0] as any;

                // Verify password
                const isValidPassword = await bcrypt.compare(password, user.password);
                if (!isValidPassword) {
                    res.status(401).json({ 
                        success: false, 
                        message: "Ongeldige gebruikersnaam of wachtwoord" 
                    });
                    return;
                }

                // Create session (you might want to use a proper session service)
                const sessionToken = this.generateSessionToken();
                
                await this.databaseService.query(
                    connection,
                    "INSERT INTO session (user_id, session_token, expires_at) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 7 DAY))",
                    [user.user_id, sessionToken]
                );

                res.status(200).json({
                    success: true,
                    message: "Succesvol ingelogd!",
                    user: {
                        user_id: user.user_id,
                        username: user.username,
                        email: user.email,
                        first_name: user.first_name,
                        last_name: user.last_name
                    },
                    token: sessionToken
                });

            } finally {
                connection.release();
            }

        } catch (error) {
            console.error("Login error:", error);
            res.status(500).json({ 
                success: false, 
                message: "Er is een technische fout opgetreden. Probeer het opnieuw." 
            });
        }
    }

    private generateSessionToken(): string {
        return 'session_' + Math.random().toString(36).substr(2, 9) + Date.now();
    }
}
