import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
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
  availableProducts = [
    { product: 'Cartão de Crédito', selected: false, availableLimit: 0, availableAmount: 0, contractedAmount: 0, contracted: false },
    { product: 'Empréstimo', selected: false, availableLimit: 0, availableAmount: 0, contractedAmount: 0, contracted: false },
    { product: 'Financiamento', selected: false, availableLimit: 0, availableAmount: 0, contractedAmount: 0, contracted: false },
    { product: 'Limite de Conta', selected: false, availableLimit: 0, availableAmount: 0, contractedAmount: 0, contracted: false },
  ];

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
      products: this.fb.array(this.buildProducts()),
    });
  }

  save() {
    if (this.form.valid) {
      const userIdManager = this.authService.getSessionStorage('userId');

      const newClient = {
        id: uuidv4(),
        ...this.form.value,
        userIdManager,
        products: this.availableProducts
          .filter((p) => p.selected)
          .map((p) => ({
            product: p.product,
            availableLimit: p.availableLimit,
            contractedAmount: 0,
            availableAmount: p.availableLimit,
            contracted: false,
          })),
      };

      this.dialogRef.close(newClient);
    }
  }

  get products(): FormArray {
    return this.form.get('products') as FormArray;
  }

  buildProducts() {
    const products = [
      'Cartão de Crédito',
      'Empréstimo',
      'Financiamento',
      'Limite de Conta',
    ];

    return products.map((p) =>
      this.fb.group({
        product: [p],
        selected: [false],
        availableLimit: [0],
      })
    );
  }

  updateAvailableAmount(product: any, index: number) {
    const selectedProduct = this.availableProducts.find(p => p.product === product.product);

    if (selectedProduct) {
      selectedProduct.availableLimit = product.availableLimit;
      selectedProduct.availableAmount = product.availableLimit;
      selectedProduct.contractedAmount = 0;
      selectedProduct.contracted = false;
      selectedProduct.selected = product.selected;
    } else {
      this.availableProducts.push({
        ...product,
        availableAmount: product.availableLimit,
        contractedAmount: 0,
        contracted: false
      });
    }
  }

  close() {
    this.dialogRef.close();
  }
}
