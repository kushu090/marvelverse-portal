import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';
import { MovieService } from '../../services/movie.service';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  username = '';
  password = '';

  error = '';
  showPassword = false;

  posters: string[] = [];

  constructor(
    private authService: AuthService,
    private router: Router,
    private movieService: MovieService
  ) {

    this.posters = this.movieService
      .all()
      .map(movie => movie.poster)
      .filter((poster): poster is string => !!poster);
  }

  login(): void {

    this.error = '';

    if (!this.username.trim() || !this.password) {
      this.error = 'Please enter username and password.';
      return;
    }

    const success = this.authService.login(
      this.username,
      this.password
    );

    if (success) {
      this.router.navigateByUrl('/dashboard');
    } else {
      this.error = 'Invalid username or password.';
    }
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }
}