import { CommonModule } from '@angular/common';
import { Component, inject, Inject, LOCALE_ID } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { ClientsService } from 'app/services/clients/clients';
import { EMPTY, switchMap } from 'rxjs';
import { AuthService } from 'app/services/auth/auth';
import { MaterialModule } from 'app/shared/material.module';

@Component({
  selector: 'app-details-client',
  templateUrl: './details-client.html',
  styleUrls: ['./details-client.scss'],
  standalone: true,
  imports: [MaterialModule, CommonModule, ReactiveFormsModule, MatInputModule, MatButtonModule, FormsModule],
  providers: [FormBuilder, { provide: LOCALE_ID, useValue: 'pt-BR' }]
})
export class ClientDialogComponent {

  clientForm!: FormGroup;
  editMode = false;

  showDeleteInput = false;
  hidePassword = true;
  deletePasswordControl = new FormControl('');

  private fb = inject(FormBuilder);
  private clientService = inject(ClientsService);
  private authService = inject(AuthService);
  private dialogRef = inject(MatDialogRef<ClientDialogComponent>);
  data = inject(MAT_DIALOG_DATA);

  ngOnInit(): void {
    this.clientForm = this.fb.group({
      id: [{ value: this.data.id, disabled: true }],
      name: [{ value: this.data.name, disabled: true }, Validators.required],
      cpfCnpj: [{ value: this.data.cpfCnpj, disabled: true }],
      agency: [{ value: this.data.agency, disabled: true }],
      account: [{ value: this.data.account, disabled: true }],
      typeAccount: [{ value: this.data.typeAccount, disabled: true }],
      segment: [{ value: this.data.segment, disabled: true }],
      products: this.fb.array(this.data.products.map((p: any) => this.createProductGroup(p)))
    });
  }

  createProductGroup(product: any): FormGroup {
    return this.fb.group({
      product: [{ value: product.product, disabled: true }],
      availableLimit: [{ value: product.availableLimit, disabled: true }, Validators.required],
      contractedAmount: [{ value: product.contractedAmount, disabled: true }],
      availableAmount: [{ value: product.availableAmount, disabled: true }],
      contracted: [{ value: product.contracted, disabled: true }]
    });
  }

  get products(): FormArray {
    return this.clientForm.get('products') as FormArray;
  }

  enableEdit(): void {
    this.editMode = true;
    this.clientForm.get('name')?.enable();
    this.products.controls.forEach(p => p.get('availableLimit')?.enable());
  }

  save(): void {
    if (this.clientForm.valid) {
      const updatedData = this.clientForm.getRawValue();

      this.clientService.updateClient(this.data.id, updatedData).subscribe({
        next: (res) => {
          console.log('Dados salvos na API:', res);
          this.dialogRef.close(res);
        },
        error: (err) => {
          console.error('Erro ao salvar dados:', err);
        }
      });
    }
  }

  onClose(): void {
    this.dialogRef.close();
  }

  passwordDelete(): void {
    this.showDeleteInput = true;
  }

  confirmDelete(): void {
    const username = sessionStorage.getItem('userNameLogged');
    const password = this.deletePasswordControl.value;

    if (!username || !password) {
      alert('Usuário ou senha inválidos');
      return;
    }

    this.authService.validatePassword(username, password).pipe(
      switchMap(isValid => {
        if (!isValid) {
          alert('Senha incorreta!');
          return EMPTY;
        }
        return this.clientService.deleteClient(this.data.id);
      })
    ).subscribe({
      next: () => this.dialogRef.close({ deleted: true, id: this.data.id }),
      error: (err: any) => console.error('Erro ao deletar cliente', err)
    });
  }


  deleteClient(): void {
    console.log('Excluir cliente:', this.data);
    this.dialogRef.close();
  }

  updateDataClient(): void {
    console.log('Atualizar dados do cliente:', this.data);
    this.dialogRef.close();
  }
}
