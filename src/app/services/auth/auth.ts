
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { User } from 'app/interfaces/users.interface';
import { map, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = "http://localhost:3000/users";

  constructor(private http: HttpClient, private router: Router) { }

  login(username: string, password: string): Observable<{ id: string; name: string, profileId: string, username: string } | null> {
    return this.http.get<User[]>(`${this.apiUrl}?username=${username}&password=${password}`)
      .pipe(
        map((users: User[]) => users.length > 0 ? { id: users[0].id, name: users[0].name, profileId: users[0].profileId, username: users[0].username } : null)
      );
  }

  setSessionStorage(key: string, value: string): void {
    sessionStorage.setItem(key, value)
  }

  getSessionStorage(key: string): string | null {
    const value = sessionStorage.getItem(key);
    return value || null;
  }

  clearKeySessionStorage(key: string): void {
    sessionStorage.removeItem(key);
  }

  validatePassword(username: string, password: string): Observable<boolean> {
    return this.http.get<User[]>(`${this.apiUrl}?username=${username}&password=${password}`)
      .pipe(
        map(users => users.length > 0)
      );
  }

  logout(){
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }
}
