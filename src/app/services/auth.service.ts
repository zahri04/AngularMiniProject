import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly STORAGE_KEY = 'user_auth';
  private readonly USERS_KEY = 'users';

  // Mock user database
  private users = [
    { email: 'mohammedAmineZahri@gmail.com', password: 'password123' }
  ];

  constructor() {
    // Initialize users in localStorage if not present
    if (!localStorage.getItem(this.USERS_KEY)) {
      localStorage.setItem(this.USERS_KEY, JSON.stringify(this.users));
    }
  }

  login(email: string, password: string): boolean {
    const users = JSON.parse(localStorage.getItem(this.USERS_KEY) || '[]');
    const user = users.find((u: any) => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify({ email }));
      return true;
    }
    return false;
  }

  signup(email: string, password: string): boolean {
    let users = JSON.parse(localStorage.getItem(this.USERS_KEY) || '[]');
    if (users.find((u: any) => u.email === email)) {
      return false; // already exists
    }
    users.push({ email, password });
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify({ email }));
    return true;
  }

  logout() {
    localStorage.removeItem(this.STORAGE_KEY);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.STORAGE_KEY);
  }

  getCurrentUser(): string | null {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (data) {
      return JSON.parse(data).email;
    }
    return null;
  }
}
