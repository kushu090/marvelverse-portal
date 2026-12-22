import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css'
})
export class ForgotPasswordComponent {

  username = '';
  newPassword = '';
  confirmPassword = '';

  error = '';
  success = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  resetPassword(): void {

    this.error = '';
    this.success = '';

    if (
      !this.username.trim() ||
      !this.newPassword ||
      !this.confirmPassword
    ) {
      this.error = 'Please complete all fields.';
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.error = 'Passwords do not match.';
      return;
    }

    const result = this.authService.resetPassword(
      this.username,
      this.newPassword
    );

    if (result.success) {
      this.success = result.message;
      this.newPassword = '';
      this.confirmPassword = '';
    } else {
      this.error = result.message;
    }
  }
}