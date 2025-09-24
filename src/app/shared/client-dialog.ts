import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MaterialModule } from './material.module';

@Component({
  selector: 'app-client-dialog',
  templateUrl: './client-dialog.html',
  standalone: true,
  imports: [MaterialModule]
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
}
