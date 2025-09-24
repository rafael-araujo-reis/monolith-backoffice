import { Component, Inject, LOCALE_ID } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MaterialModule } from '../../material.module';
import { CommonModule, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-client-dialog',
  templateUrl: './client-dialog.html',
  styleUrls: ['./client-dialog.scss'],
  standalone: true,
  imports: [MaterialModule, CommonModule, CurrencyPipe],
  providers: [{ provide: LOCALE_ID, useValue: 'pt-BR' }]
})
export class ClientDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ClientDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    console.log('data', data)
  }

  onClose(): void {
    this.dialogRef.close();
  }

  deleteClient(): void {
    // Lógica para excluir o cliente
    console.log('Excluir cliente:', this.data);
    this.dialogRef.close();
  }

  updateDataClient(): void {
    // Lógica para atualizar os dados do cliente
    console.log('Atualizar dados do cliente:', this.data);
    this.dialogRef.close();
  }
}
