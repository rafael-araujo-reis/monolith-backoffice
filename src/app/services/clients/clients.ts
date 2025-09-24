import { AuthService } from 'app/services/auth/auth';

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from 'app/interfaces/users.interface';
import { map, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClientsService {

  private apiUrl = "http://localhost:3000/clients";

  constructor(private http: HttpClient) { }

  getClients(idUser: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}?userIdManager=${idUser}`);
  }
}
