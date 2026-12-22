import { Injectable, signal } from '@angular/core';

export interface MarvelUser {
  username: string;
  email: string;
  password: string;
}

export interface AuthResult {
  success: boolean;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly USERS_KEY = 'marvelverse_users';
  private readonly SESSION_KEY = 'marvelverse_auth';
  private readonly CURRENT_USER_KEY = 'marvelverse_current_user';

  isAuthenticated = signal<boolean>(
    sessionStorage.getItem(this.SESSION_KEY) === 'true'
  );

  // Compatibility with older layout code
  signedIn = this.isAuthenticated;

  // Retrieve registered users
  private getUsers(): MarvelUser[] {
    try {
      const data = localStorage.getItem(this.USERS_KEY);
      const users = data ? JSON.parse(data) : [];

      return Array.isArray(users) ? users : [];
    } catch {
      return [];
    }
  }

  // Save registered users
  private saveUsers(users: MarvelUser[]): void {
    localStorage.setItem(
      this.USERS_KEY,
      JSON.stringify(users)
    );
  }

  // Register a new user
  register(
    username: string,
    email: string,
    password: string
  ): AuthResult {

    const cleanUsername = username.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanUsername || !cleanEmail || !password) {
      return {
        success: false,
        message: 'All fields are required.'
      };
    }

    if (!/^[a-zA-Z0-9_]{3,30}$/.test(cleanUsername)) {
      return {
        success: false,
        message: 'Username must contain 3-30 letters, numbers or underscores.'
      };
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return {
        success: false,
        message: 'Enter a valid email address.'
      };
    }

    if (password.length < 8) {
      return {
        success: false,
        message: 'Password must contain at least 8 characters.'
      };
    }

    const users = this.getUsers();

    const duplicateUser = users.some(user =>
      user.username.toLowerCase() === cleanUsername.toLowerCase()
    );

    if (duplicateUser) {
      return {
        success: false,
        message: 'Username is already registered.'
      };
    }

    const duplicateEmail = users.some(user =>
      user.email.toLowerCase() === cleanEmail
    );

    if (duplicateEmail) {
      return {
        success: false,
        message: 'Email is already registered.'
      };
    }

    users.push({
      username: cleanUsername,
      email: cleanEmail,
      password
    });

    this.saveUsers(users);

    return {
      success: true,
      message: 'Account created successfully. Please log in.'
    };
  }

  // Login with registered credentials
  login(username: string, password: string): boolean {

    const cleanUsername = username.trim().toLowerCase();

    const user = this.getUsers().find(
      item =>
        (
          item.username.toLowerCase() === cleanUsername ||
          item.email.toLowerCase() === cleanUsername
        ) &&
        item.password === password
    );

    if (!user) {
      return false;
    }

    sessionStorage.setItem(this.SESSION_KEY, 'true');

    sessionStorage.setItem(
      this.CURRENT_USER_KEY,
      user.username
    );

    this.isAuthenticated.set(true);

    return true;
  }

  // Local demo password reset
  resetPassword(
    username: string,
    newPassword: string
  ): AuthResult {

    const cleanUsername = username.trim().toLowerCase();

    if (!cleanUsername || !newPassword) {
      return {
        success: false,
        message: 'Username and new password are required.'
      };
    }

    if (newPassword.length < 8) {
      return {
        success: false,
        message: 'Password must contain at least 8 characters.'
      };
    }

    const users = this.getUsers();

    const user = users.find(
      item =>
        item.username.toLowerCase() === cleanUsername ||
        item.email.toLowerCase() === cleanUsername
    );

    if (!user) {
      return {
        success: false,
        message: 'Registered user not found.'
      };
    }

    user.password = newPassword;

    this.saveUsers(users);

    // End the current demo session after a reset
    this.logout();

    return {
      success: true,
      message: 'Password updated. Please log in again.'
    };
  }

  // Get logged-in username
  getCurrentUser(): string {
    return sessionStorage.getItem(this.CURRENT_USER_KEY) || '';
  }

  // Logout
  logout(): void {
    sessionStorage.removeItem(this.SESSION_KEY);
    sessionStorage.removeItem(this.CURRENT_USER_KEY);

    this.isAuthenticated.set(false);
  }
}