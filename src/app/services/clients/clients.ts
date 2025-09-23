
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

  // http://localhost:3000/clients?userIdManager=fd14d9f0-c3c4-4471-bb2b-78b11280a602

  getClients(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}?userIdManager=fd14d9f0-c3c4-4471-bb2b-78b11280a602`);
  }
}
