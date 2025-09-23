import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MaterialModule } from 'app/shared/material.module';
import { AuthService } from 'app/services/auth';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, MaterialModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  form: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.form = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.form.valid) {
      const { username, password } = this.form.value;

      console.log('Username:', username);
      console.log('Password:', password);

      this.authService.login(username, password).subscribe({
        next: () => {
          if (true) {
            console.log('Login successful, redirecting...');
          } else {
            console.log('Invalid credentials');
          }
        }
      })
    } else {
      console.log('Show form errors');
    }
  }
}
