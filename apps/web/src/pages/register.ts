// Registration page functionality
import { AuthService } from '../services/authService.js';

class RegisterPage {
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

   this.form = document.getElementById('registerForm') as HTMLFormElement;
   if (this.form) {
     this.form.addEventListener('submit', this.handleSubmit.bind(this));
   }

   // Add input event listeners for real-time validation
   this.addInputListeners();
  }

  private addInputListeners(): void {
   const inputs = [
     'username',
     'email',
     'password',
     'confirmPassword',
     'firstName',
     'lastName'
   ];

   inputs.forEach(inputId => {
     const input = document.getElementById(inputId) as HTMLInputElement;
     if (input) {
       input.addEventListener('blur', () => this.validateField(input));
       input.addEventListener('input', () => {
         // Clear error when user starts typing
         if (input.classList.contains('error')) {
           this.validateField(input);
         }
       });
     }
   });
  }

  private validateField(input: HTMLInputElement): void {
   const value = input.value.trim();
   let isValid = true;
   let errorMessage = '';

   switch (input.id) {
     case 'username':
       if (!value) {
         isValid = false;
         errorMessage = 'Gebruikersnaam is verplicht';
       } else if (value.length < 3) {
         isValid = false;
         errorMessage = 'Gebruikersnaam moet minimaal 3 tekens lang zijn';
       } else if (!/^[a-zA-Z0-9_]+$/.test(value)) {
         isValid = false;
         errorMessage = 'Gebruikersnaam mag alleen letters, cijfers en underscores bevatten';
       }
       break;

     case 'email':
       if (!value) {
         isValid = false;
         errorMessage = 'E-mailadres is verplicht';
       } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
         isValid = false;
         errorMessage = 'Ongeldig e-mailadres';
       }
       break;

     case 'password':
       if (!value) {
         isValid = false;
         errorMessage = 'Wachtwoord is verplicht';
       } else if (value.length < 6) {
         isValid = false;
         errorMessage = 'Wachtwoord moet minimaal 6 tekens lang zijn';
       }
       break;

     case 'confirmPassword':
       const password = (document.getElementById('password') as HTMLInputElement).value;
       if (!value) {
         isValid = false;
         errorMessage = 'Bevestig wachtwoord is verplicht';
       } else if (value !== password) {
         isValid = false;
         errorMessage = 'Wachtwoorden komen niet overeen';
       }
       break;

     case 'firstName':
       if (!value) {
         isValid = false;
         errorMessage = 'Voornaam is verplicht';
       } else if (value.length < 2) {
         isValid = false;
         errorMessage = 'Voornaam moet minimaal 2 tekens lang zijn';
       }
       break;

     case 'lastName':
       if (!value) {
         isValid = false;
         errorMessage = 'Achternaam is verplicht';
       } else if (value.length < 2) {
         isValid = false;
         errorMessage = 'Achternaam moet minimaal 2 tekens lang zijn';
       }
       break;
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
   const userData = {
     username: formData.get('username') as string,
     email: formData.get('email') as string,
     password: formData.get('password') as string,
     confirmPassword: formData.get('confirmPassword') as string,
     first_name: formData.get('firstName') as string,
     last_name: formData.get('lastName') as string
   };

   // Validate form
   const validation = this.authService.validateRegistrationForm(userData);

   if (!validation.isValid) {
     this.showErrors(validation.errors);
     return;
   }

   // Show loading state
   this.setLoadingState(true);

   try {
     const result = await this.authService.register({
      username: userData.username,
      email: userData.email,
      password: userData.password,
      confirmPassword: userData.confirmPassword,
      first_name: userData.first_name,
      last_name: userData.last_name
    });

     if (result.success) {
       this.showMessage('Registratie succesvol! Je wordt nu doorgestuurd naar de inlogpagina...', 'success');

       // Redirect to login page after successful registration
       setTimeout(() => {
         window.location.href = '/login.html';
       }, 2000);
     } else {
       this.showMessage(result.message, 'error');
     }
   } catch (error) {
     console.error('Registration error:', error);
     this.showMessage('Er is een fout opgetreden bij het registreren', 'error');
   } finally {
     this.setLoadingState(false);
   }
  }

  private showErrors(errors: string[]): void {
   // Clear previous errors
   this.clearErrors();

   // Show field-specific errors
   errors.forEach(error => {
     if (error.includes('Gebruikersnaam')) {
       this.showFieldError(
         document.getElementById('username') as HTMLInputElement,
         error
       );
     } else if (error.includes('E-mail')) {
       this.showFieldError(
         document.getElementById('email') as HTMLInputElement,
         error
       );
     } else if (error.includes('Wachtwoord')) {
       this.showFieldError(
         document.getElementById('password') as HTMLInputElement,
         error
       );
     } else if (error.includes('overeen')) {
       this.showFieldError(
         document.getElementById('confirmPassword') as HTMLInputElement,
         error
       );
     } else if (error.includes('Voornaam')) {
       this.showFieldError(
         document.getElementById('firstName') as HTMLInputElement,
         error
       );
     } else if (error.includes('Achternaam')) {
       this.showFieldError(
         document.getElementById('lastName') as HTMLInputElement,
         error
       );
     } else {
       // Show general error
       this.showMessage(error, 'error');
     }
   });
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
   const submitButton = document.getElementById('register-btn') as HTMLButtonElement;
   if (submitButton) {
     submitButton.disabled = loading;
     submitButton.textContent = loading ? 'Bezig met registreren...' : 'Registreren';
     submitButton.classList.toggle('loading', loading);
   }
  }
}

// Initialize register page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new RegisterPage();
});

export { RegisterPage };
