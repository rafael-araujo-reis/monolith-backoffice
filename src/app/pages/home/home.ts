import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Client } from 'app/interfaces/clients.interface';
import { AuthService } from 'app/services/auth/auth';
import { ClientsService } from 'app/services/clients/clients';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  clients: Client[] = [];
  constructor(private clientsService: ClientsService) { }


  ngOnInit(): void {
    this.clientsService.getClients().subscribe((clients: Client[]) => {
      console.log(clients);
      this.clients = clients;
    });
  }
}
