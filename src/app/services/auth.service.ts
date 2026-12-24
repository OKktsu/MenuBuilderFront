import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient, private router: Router) { }

  signup(model: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/Auth/register`, model);
  }

  login(credentials: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/Auth/login`, credentials).pipe(
      tap((response: any) => {
        if (response.token) {
          localStorage.setItem('token', response.token);
        }
        if (response.user) {
          localStorage.setItem('user', JSON.stringify(response.user));
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    if (!token) return false;
    // Sessão vencida conta como deslogado; sem isso o painel abre vazio, com erro em toda chamada.
    const exp = this.decodeToken(token)?.exp;
    if (typeof exp === 'number' && exp * 1000 > Date.now()) return true;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return false;
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getUser(): { name: string; email: string } | null {
    const saved = localStorage.getItem('user');
    const token = this.getToken();
    // A API devolve nomeCompleto; no JWT o nome vem em unique_name.
    const data = saved ? JSON.parse(saved) : token ? this.decodeToken(token) : null;
    if (!data) return null;
    return {
      name:  data.nomeCompleto || data.name || data.unique_name || 'Usuário',
      email: data.email || ''
    };
  }

  private decodeToken(token: string): any {
    try {
      const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      const bytes = Uint8Array.from(atob(base64), c => c.charCodeAt(0));
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch {
      return null;
    }
  }
}
