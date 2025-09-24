import { ClientDialogComponent } from 'app/shared/client-dialog';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Client } from 'app/interfaces/clients.interface';
import { AuthService } from 'app/services/auth/auth';
import { ClientsService } from 'app/services/clients/clients';
import { MaterialModule } from 'app/shared/material.module';
import { MaskCpfCnpjPipe } from 'app/shared/pipes/mask-cpf-cnpj.pipe';
import { Header } from 'app/shared/components/header/header';
import { Menu } from 'app/shared/components/menu/menu';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MaskCpfCnpjPipe, MaterialModule, Header, Menu],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  clients: Client[] = [];
  constructor(private clientsService: ClientsService, private authService: AuthService, private dialog: MatDialog) { }

  ngOnInit(): void {
    const idUser = this.authService.getSessionStorage("userId");

    if (!!idUser) {
      this.clientsService.getClients(idUser).subscribe((clients: Client[]) => {
        this.clients = clients;
        console.log(clients)
      });
    }
  }

  detailsClient(client: Client) {
    this.dialog.open(ClientDialogComponent, {
      data: client
    });
  }
}
