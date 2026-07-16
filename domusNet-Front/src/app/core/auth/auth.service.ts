import { Injectable } from '@angular/core';
import { AuthResponse, JwtPayload } from './auth.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly tokenKey = 'domus.token';
  private readonly userKey = 'domus.user';
  private readonly rememberKey = 'domus.remember';
  private readonly usernameKey = 'domus.username';

  setSession(auth: AuthResponse, remember: boolean): void {
    this.storeToken(auth.jwt, remember);
    this.storeUser({ username: auth.username }, remember);
  }

  setRememberPreferences(username: string | null, remember: boolean): void {
    if (remember && username) {
      localStorage.setItem(this.rememberKey, 'true');
      localStorage.setItem(this.usernameKey, username);
    } else {
      localStorage.removeItem(this.rememberKey);
      localStorage.removeItem(this.usernameKey);
    }
  }

  getRememberPreferences(): { remember: boolean; username: string | null } {
    const remember = localStorage.getItem(this.rememberKey) === 'true';
    const username = remember ? localStorage.getItem(this.usernameKey) : null;
    return { remember, username };
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey) ?? sessionStorage.getItem(this.tokenKey);
  }

  getTokenPayload(token?: string): JwtPayload | null {
    const jwt = token ?? this.getToken();
    if (!jwt) {
      return null;
    }

    try {
      const base64Payload = jwt.split('.')[1];
      const payload = atob(base64Payload.replace(/-/g, '+').replace(/_/g, '/'));
      return JSON.parse(payload) as JwtPayload;
    } catch {
      return null;
    }
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) {
      return false;
    }

    const payload = this.getTokenPayload(token);
    if (!payload?.exp) {
      return true;
    }

    const expiration = payload.exp * 1000;
    return Date.now() < expiration;
  }

  getUsername(): string | null {
    const userJson = localStorage.getItem(this.userKey) ?? sessionStorage.getItem(this.userKey);
    if (!userJson) {
      return null;
    }

    try {
      const user = JSON.parse(userJson) as { username?: string };
      return user.username ?? null;
    } catch {
      return null;
    }
  }

  clearSession(): void {
    localStorage.removeItem(this.tokenKey);
    sessionStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    sessionStorage.removeItem(this.userKey);
  }

  logout(): void {
    this.clearSession();
  }

  private storeToken(token: string, remember: boolean): void {
    const storage = remember ? localStorage : sessionStorage;
    const secondaryStorage = remember ? sessionStorage : localStorage;

    storage.setItem(this.tokenKey, token);
    secondaryStorage.removeItem(this.tokenKey);
  }

  private storeUser(user: { username: string }, remember: boolean): void {
    const storage = remember ? localStorage : sessionStorage;
    const secondaryStorage = remember ? sessionStorage : localStorage;

    storage.setItem(this.userKey, JSON.stringify(user));
    secondaryStorage.removeItem(this.userKey);
  }
}
