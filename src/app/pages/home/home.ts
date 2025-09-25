import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Client } from 'app/interfaces/clients.interface';
import { Product, ProductSummary } from 'app/interfaces/products.interface';
import { AuthService } from 'app/services/auth/auth';
import { ClientsService } from 'app/services/clients/clients';
import { Header } from 'app/shared/components/header/header';
import { Menu } from 'app/shared/components/menu/menu';
import { ClientDialogComponent } from 'app/shared/components/modals/details-client/details-client';
import { ClientCreateDialog } from 'app/shared/components/modals/new-cliente/client-create-dialog/client-create-dialog';
import { MaterialModule } from 'app/shared/material.module';
import { MaskCpfCnpjPipe } from 'app/shared/pipes/mask-cpf-cnpj.pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MaskCpfCnpjPipe, MaterialModule, Header, Menu],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  clients: Client[] = [];
  customers: Product[] = [];
  productSummary: ProductSummary[] = [];
  constructor(private clientsService: ClientsService, private authService: AuthService, private dialog: MatDialog) { }

  ngOnInit(): void {
    const idUser = this.authService.getSessionStorage("userId");

    if (!!idUser) {
      this.clientsService.getClients(idUser).subscribe((clients: Client[]) => {
        this.clients = clients;
        this.customers = clients.map(client => (client.products)).flat();

        this.productSummary = this.summarizeProducts(this.customers);
      });
    }
  }

  detailsClient(client: Client) {
    const dialogRef = this.dialog.open(ClientDialogComponent, {
      width: '60%',
      maxWidth: '100vw',
      panelClass: 'my-dialog',
      data: client
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const index = this.clients.findIndex(c => c.id === result.id);

        if (index !== -1) {
          this.clients[index] = result;
          this.clients = [...this.clients];
        }
      }

      if (result.deleted) {
        this.clients = this.clients.filter((c: Client): boolean => c.id !== result.id);
        this.customers = this.clients.map((client: Client): Product[] => (client.products)).flat();
        this.productSummary = this.summarizeProducts(this.customers);
      }
    });
  }

  summarizeProducts(products: Product[]): ProductSummary[] {
    const summaryMap: Record<string, { total: number; contracted: number }> = {};

    products.forEach(prod => {
      if (!summaryMap[prod.product]) {
        summaryMap[prod.product] = { total: 0, contracted: 0 };
      }

      if (prod.contracted) {
        summaryMap[prod.product].contracted += 1;
      }
      summaryMap[prod.product].total += 1;
    });

    return Object.entries(summaryMap).map(([product, counts]) => ({
      product,
      total: counts.total,
      contracted: counts.contracted
    }));
  }

  newClient() {
    const dialogRef = this.dialog.open(ClientCreateDialog, {
      width: '600px',
      panelClass: 'my-dialog',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.clientsService.createdClient(result).subscribe((res) => {
          this.clients.push(res);
          this.customers.push(...res.products);
          this.productSummary = this.summarizeProducts(this.customers);
        });
      }
    });
  }


}
