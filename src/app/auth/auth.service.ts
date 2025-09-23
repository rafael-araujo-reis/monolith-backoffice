import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, switchMap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { UserProfile } from 'app/models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private user$ = new BehaviorSubject<UserProfile | null>(null);
  userObs$ = this.user$.asObservable();

  constructor(private http: HttpClient) {
    const raw = localStorage.getItem('app_user');
    if (raw) this.user$.next(JSON.parse(raw));
  }

  // Login simulado
  loginMock(username: string, password: string): Observable<UserProfile | null> {
    return this.http.get<UserProfile[]>(`api/users`).pipe(
      switchMap(users => {
        const found = users.find(u => u.uid === username && password === 'password'); // ajuste conforme necessário
        if (found) {
          const user: UserProfile = { uid: found.uid, displayName: found.displayName, role: found.role };
          this.setUser(user);
          return of(user);
        }
        return of(null);
      })
    );
  }

  // Login "Google" simulado
  loginWithGoogleMock(): Observable<UserProfile> {
    // você pode chamar aqui sua própria API de OAuth ou apenas simular
    const mockUser: UserProfile = {
      uid: 'google-user-123',
      displayName: 'Usuário Google',
      role: 'user'
    };
    this.setUser(mockUser);
    return of(mockUser);
  }

  logout() {
    this.setUser(null);
  }

  private setUser(u: UserProfile | null) {
    this.user$.next(u);
    if (u) localStorage.setItem('app_user', JSON.stringify(u));
    else localStorage.removeItem('app_user');
  }

  get currentUser() { return this.user$.value; }
}
