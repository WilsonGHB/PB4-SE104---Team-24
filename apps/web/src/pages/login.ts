// Login page functionality
import { AuthService } from '../services/authService.js';

class LoginPage {
  private authService: AuthService;
  private form: HTMLFormElement | null = null;

  constructor() {
    this.authService = AuthService.getInstance();
    this.initializePage();
  }

  private initializePage(): void {
    // Check if user is already logged in
    if (this.authService.isLoggedIn()) {
      window.location.href = '/home.html';
      return;
    }

    this.form = document.getElementById('loginForm') as HTMLFormElement;
    if (this.form) {
      this.form.addEventListener('submit', this.handleSubmit.bind(this));
    }

    // Add input event listeners for real-time validation
    this.addInputListeners();
  }

  private addInputListeners(): void {
    const usernameInput = document.getElementById('username') as HTMLInputElement;
    const passwordInput = document.getElementById('password') as HTMLInputElement;

    if (usernameInput) {
      usernameInput.addEventListener('blur', () => this.validateField(usernameInput));
    }

    if (passwordInput) {
      passwordInput.addEventListener('blur', () => this.validateField(passwordInput));
    }
  }

  private validateField(input: HTMLInputElement): void {
    const value = input.value.trim();
    let isValid = true;
    let errorMessage = '';

    if (!value) {
      isValid = false;
      errorMessage = 'Dit veld is verplicht';
    } else if (input.id === 'username' && value.length < 3) {
      isValid = false;
      errorMessage = 'Gebruikersnaam moet minimaal 3 tekens lang zijn';
    } else if (input.id === 'password' && value.length < 6) {
      isValid = false;
      errorMessage = 'Wachtwoord moet minimaal 6 tekens lang zijn';
    }

    this.showFieldError(input, isValid ? '' : errorMessage);
  }

  private showFieldError(input: HTMLInputElement, message: string): void {
    const errorElement = document.getElementById(`${input.id}-error`) as HTMLElement;
    if (errorElement) {
      errorElement.textContent = message;
      errorElement.style.display = message ? 'block' : 'none';
    }

    // Add/remove error styling
    if (message) {
      input.classList.add('error');
    } else {
      input.classList.remove('error');
    }
  }

  private async handleSubmit(event: Event): Promise<void> {
    event.preventDefault();

    if (!this.form) return;

    const formData = new FormData(this.form);
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;

    // Validate form
    const validation = this.authService.validateLoginForm({ username, password });

    if (!validation.isValid) {
      this.showErrors(validation.errors);
      return;
    }

    // Show loading state
    this.setLoadingState(true);

    try {
      const result = await this.authService.login({ username, password });

      if (result.success) {
        this.showMessage('Succesvol ingelogd! Redirecten...', 'success');

        // Redirect to home page after successful login
        setTimeout(() => {
          window.location.href = '/home.html';
        }, 1500);
      } else {
        this.showMessage(result.message, 'error');
      }
    } catch (error) {
      console.error('Login error:', error);
      this.showMessage('Er is een fout opgetreden bij het inloggen', 'error');
    } finally {
      this.setLoadingState(false);
    }
  }

  private showErrors(errors: string[]): void {
    // Clear previous errors
    this.clearErrors();

    // Show username error
    const usernameError = errors.find(error => error.includes('Gebruikersnaam'));
    if (usernameError) {
      this.showFieldError(
        document.getElementById('username') as HTMLInputElement,
        usernameError
      );
    }

    // Show password error
    const passwordError = errors.find(error => error.includes('Wachtwoord'));
    if (passwordError) {
      this.showFieldError(
        document.getElementById('password') as HTMLInputElement,
        passwordError
      );
    }

    // Show general error
    const generalError = errors.find(error => 
      !error.includes('Gebruikersnaam') && !error.includes('Wachtwoord')
    );
    if (generalError) {
      this.showMessage(generalError, 'error');
    }
  }

  private clearErrors(): void {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
      (element as HTMLElement).textContent = '';
      (element as HTMLElement).style.display = 'none';
    });

    const inputs = document.querySelectorAll('.error');
    inputs.forEach(input => input.classList.remove('error'));
  }

  private showMessage(message: string, type: 'success' | 'error'): void {
    const messageElement = document.getElementById('message');
    if (messageElement) {
      messageElement.textContent = message;
      messageElement.className = `message message-${type}`;
      messageElement.style.display = 'block';
    }
  }

  private setLoadingState(loading: boolean): void {
    const submitButton = document.getElementById('login-btn') as HTMLButtonElement;
    if (submitButton) {
      submitButton.disabled = loading;
      submitButton.textContent = loading ? 'Bezig met inloggen...' : 'Inloggen';
      submitButton.classList.toggle('loading', loading);
    }
  }
}

// Initialize login page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new LoginPage();
});

export { LoginPage };
