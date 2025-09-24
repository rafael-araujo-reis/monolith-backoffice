import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Client } from 'app/interfaces/clients.interface';
import { AuthService } from 'app/services/auth/auth';
import { ClientsService } from 'app/services/clients/clients';
import { MaterialModule } from 'app/shared/material.module';
import { MaskCpfCnpjPipe } from 'app/shared/pipes/mask-cpf-cnpj.pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MaskCpfCnpjPipe, MaterialModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  clients: Client[] = [];
  constructor(private clientsService: ClientsService, private authService: AuthService) { }

  ngOnInit(): void {
    const idUser = this.authService.getSessionStorage("userId");

    if(!!idUser){
      this.clientsService.getClients(idUser).subscribe((clients: Client[]) => {
        this.clients = clients;
      });
    }
  }

  detailsClient(event: any){
    console.log('ver detalhes', event)
  }
}
