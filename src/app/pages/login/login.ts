import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MaterialModule } from 'app/shared/material.module';
import { AuthService } from 'app/services/auth/auth';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, MaterialModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  host: { 'ngSkipHydration': '' }
})
export class Login {
  form: FormGroup;
  isInvalid = false;
  messageIsInvalid = "Usuário ou senha inválidos";

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.form = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.form.valid) {
      this.isInvalid = false;
      const { username, password } = this.form.value;

      this.authService.login(username, password).subscribe({
        next: (user) => {
          if (user) {
            sessionStorage.setItem('userId', user.id);
            sessionStorage.setItem('profileId', user.profileId);
            sessionStorage.setItem('userName', user.name);
            sessionStorage.setItem('userNameLogged', user.username);
            this.router.navigate(['/home']);
          } else {
            this.isInvalid = true;
            this.form.reset();
          }
        }
      })
    } else {
      console.error('Show form errors');
    }
  }
}
