
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClientsService {

  private apiUrl = "http://localhost:3000/clients";

  constructor(private http: HttpClient) { }

  getClients(idUser: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}?userIdManager=${idUser}`);
  }

  updateClient(id: string, data: any): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}`, data);
  }

  deleteClient(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  createdClient(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
}
