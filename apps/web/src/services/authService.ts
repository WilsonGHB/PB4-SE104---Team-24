// Authentication Service with Database Integration
export interface User {
  user_id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
  newsletter: boolean;
  created_at: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  first_name: string;
  last_name: string;
}

export interface AuthResult {
  success: boolean;
  message: string;
  user?: User;
  token?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

class AuthService {
  private static instance: AuthService;
  private currentUser: User | null = null;
  private readonly API_BASE = 'http://localhost:3000/api'; // Update met je API endpoint

  private constructor() {}

  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  public isLoggedIn(): boolean {
    const token = localStorage.getItem('auth_token');
    const user = localStorage.getItem('current_user');
    return !!(token && user);
  }

  public getCurrentUser(): User | null {
    if (!this.currentUser) {
      const userStr = localStorage.getItem('current_user');
      if (userStr) {
        this.currentUser = JSON.parse(userStr);
      }
    }
    return this.currentUser;
  }

  public async login(request: LoginRequest): Promise<AuthResult> {
    try {
      const response = await fetch(`${this.API_BASE}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request)
      });

      const result = await response.json();
      
      if (result.success) {
        // Sla token en user op in localStorage
        localStorage.setItem('auth_token', result.token || '');
        localStorage.setItem('current_user', JSON.stringify(result.user));
        this.currentUser = result.user || null;
      }
      
      return result;
    } catch (error) {
      console.error('Login API error:', error);
      return {
        success: false,
        message: 'Er is een technische fout opgetreden. Probeer het opnieuw.'
      };
    }
  }

  public async register(request: RegisterRequest): Promise<AuthResult> {
    try {
      const response = await fetch(`${this.API_BASE}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request)
      });

      const result = await response.json();
      
      if (result.success) {
        // Sla user info op voor toekomstig gebruik
        localStorage.setItem('pending_registration', JSON.stringify({
          username: request.username,
          email: request.email,
          timestamp: new Date().toISOString()
        }));
      }
      
      return result;
    } catch (error) {
      console.error('Registration API error:', error);
      return {
        success: false,
        message: 'Er is een technische fout opgetreden. Probeer het opnieuw.'
      };
    }
  }

  public logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('current_user');
    localStorage.removeItem('pending_registration');
    this.currentUser = null;
  }

  public validateLoginForm(request: LoginRequest): ValidationResult {
    const errors: string[] = [];

    // Username validation
    if (!request.username || request.username.trim().length === 0) {
      errors.push('Gebruikersnaam is verplicht');
    } else if (request.username.length < 3) {
      errors.push('Gebruikersnaam moet minimaal 3 tekens lang zijn');
    } else if (!/^[a-zA-Z0-9_]+$/.test(request.username)) {
      errors.push('Gebruikersnaam mag alleen letters, cijfers en underscores bevatten');
    }

    // Password validation
    if (!request.password || request.password.trim().length === 0) {
      errors.push('Wachtwoord is verplicht');
    } else if (request.password.length < 6) {
      errors.push('Wachtwoord moet minimaal 6 tekens lang zijn');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  public validateRegistrationForm(request: RegisterRequest): ValidationResult {
    const errors: string[] = [];

    // Username validation
    if (!request.username || request.username.trim().length === 0) {
      errors.push('Gebruikersnaam is verplicht');
    } else if (request.username.length < 3) {
      errors.push('Gebruikersnaam moet minimaal 3 tekens lang zijn');
    } else if (!/^[a-zA-Z0-9_]+$/.test(request.username)) {
      errors.push('Gebruikersnaam mag alleen letters, cijfers en underscores bevatten');
    }

    // Email validation
    if (!request.email || request.email.trim().length === 0) {
      errors.push('E-mailadres is verplicht');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(request.email)) {
      errors.push('Ongeldig e-mailadres');
    }

    // Password validation
    if (!request.password || request.password.trim().length === 0) {
      errors.push('Wachtwoord is verplicht');
    } else if (request.password.length < 6) {
      errors.push('Wachtwoord moet minimaal 6 tekens lang zijn');
    }

    // Confirm password validation
    if (!request.confirmPassword || request.confirmPassword.trim().length === 0) {
      errors.push('Bevestig wachtwoord is verplicht');
    } else if (request.password !== request.confirmPassword) {
      errors.push('Wachtwoorden komen niet overeen');
    }

    // First name validation
    if (!request.first_name || request.first_name.trim().length === 0) {
      errors.push('Voornaam is verplicht');
    } else if (request.first_name.length < 2) {
      errors.push('Voornaam moet minimaal 2 tekens lang zijn');
    }

    // Last name validation
    if (!request.last_name || request.last_name.trim().length === 0) {
      errors.push('Achternaam is verplicht');
    } else if (request.last_name.length < 2) {
      errors.push('Achternaam moet minimaal 2 tekens lang zijn');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  }

export { AuthService };
