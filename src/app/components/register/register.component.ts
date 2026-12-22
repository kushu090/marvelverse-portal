import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  // Registration form fields
  username: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';

  // UI state
  error: string = '';
  success: string = '';
  showPassword: boolean = false;
  isSubmitting: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  // Toggle password visibility
  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  // Validate username
  private isValidUsername(username: string): boolean {
    return /^[a-zA-Z0-9_]{3,30}$/.test(username);
  }

  // Validate email
  private isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Validate password strength
  private isValidPassword(password: string): boolean {
    return (
      password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /[0-9]/.test(password) &&
      /[^A-Za-z0-9]/.test(password)
    );
  }

  // Register user
  register(): void {

    this.error = '';
    this.success = '';

    if (this.isSubmitting) {
      return;
    }

    const username = this.username.trim();
    const email = this.email.trim().toLowerCase();

    // Required fields
    if (
      !username ||
      !email ||
      !this.password ||
      !this.confirmPassword
    ) {
      this.error = 'Please complete all registration fields.';
      return;
    }

    // Username validation
    if (!this.isValidUsername(username)) {
      this.error =
        'Username must contain 3-30 letters, numbers or underscores.';
      return;
    }

    // Email validation
    if (!this.isValidEmail(email)) {
      this.error = 'Please enter a valid email address.';
      return;
    }

    // Password strength validation
    if (!this.isValidPassword(this.password)) {
      this.error =
        'Password must have at least 8 characters, including uppercase, lowercase, number and special character.';
      return;
    }

    // Confirm password
    if (this.password !== this.confirmPassword) {
      this.error = 'Password and confirm password do not match.';
      return;
    }

    this.isSubmitting = true;

    try {
      // Save user using AuthService
      const result = this.authService.register(
        username,
        email,
        this.password
      );

      if (result.success) {

        this.success =
          'Registration successful! Redirecting to login...';

        // Clear sensitive form fields
        this.password = '';
        this.confirmPassword = '';

        // Navigate to login
        this.router.navigate(['/login'], {
          queryParams: {
            registered: 'true'
          }
        });

      } else {
        this.error = result.message;
      }

    } catch (error) {

      console.error('Registration failed:', error);

      this.error =
        'Unable to register at the moment. Please try again.';

    } finally {
      this.isSubmitting = false;
    }
  }

  // Reset registration form
  resetForm(): void {
    this.username = '';
    this.email = '';
    this.password = '';
    this.confirmPassword = '';

    this.error = '';
    this.success = '';
    this.showPassword = false;
  }

  // Navigate to login
  goToLogin(): void {
    this.router.navigateByUrl('/login');
  }
}