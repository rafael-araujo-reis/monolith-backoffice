
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from 'app/interfaces/users.interface';
import { map, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = "http://localhost:3000/users";

  constructor(private http: HttpClient) { }

  login(username: string, password: string): Observable<{ id: string; name: string } | null> {
    return this.http.get<User[]>(`${this.apiUrl}?username=${username}&password=${password}`)
      .pipe(
        map((users: User[]) => users.length > 0 ? { id: users[0].id, name: users[0].name } : null)
      );
  }
}
