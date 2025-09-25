import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { AuthService } from 'app/services/auth/auth';
import { MaterialModule } from 'app/shared/material.module';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-client-create-dialog',
  templateUrl: './client-create-dialog.html',
  styleUrls: ['./client-create-dialog.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule, MatSelectModule],
})
export class ClientCreateDialog {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<ClientCreateDialog>,
    private authService: AuthService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      agency: ['', Validators.required],
      account: ['', Validators.required],
      typeAccount: ['', Validators.required],
      cpfCnpj: ['', Validators.required],
      segment: ['', Validators.required],
    });
  }

  save() {
    if (this.form.valid) {
      const userIdManager = this.authService.getSessionStorage('userId');

      const newClient = {
        id: uuidv4(),
        ...this.form.value,
        userIdManager,
        products: [
          {
            product: 'Cartão de Crédito',
            availableLimit: 10000,
            contractedAmount: 0,
            availableAmount: 10000,
            contracted: false,
          },
          {
            product: 'Empréstimo',
            availableLimit: 40000,
            contractedAmount: 20000,
            availableAmount: 20000,
            contracted: true,
          },
          {
            product: 'Financiamento',
            availableLimit: 150000,
            contractedAmount: 0,
            availableAmount: 150000,
            contracted: false,
          },
          {
            product: 'Limite de Conta',
            availableLimit: 15000,
            contractedAmount: 0,
            availableAmount: 15000,
            contracted: false,
          },
        ],
      };

      this.dialogRef.close(newClient);
    }
  }

  close() {
    this.dialogRef.close();
  }
}
