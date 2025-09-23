import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  form = new FormGroup({
    username: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required])
  });
  loading = false;

  constructor(private auth: AuthService, private router: Router, private snack: MatSnackBar) {
    console.log('LoginComponent initialized');
  }

  loginMock() {
    if (this.form.invalid) return;
    this.loading = true;
    const { username, password } = this.form.value;
    this.auth.loginMock(username!, password!).subscribe(u => {
      this.loading = false;
      if (u) this.router.navigate(['/']);
      else this.snack.open('Usuário/senha inválidos', 'Fechar', { duration: 3000 });
    });
  }

  async loginGoogle() {
    this.loading = true;
    const user = await this.auth//.loginWithGoogle();
    this.loading = false;
    if (user) this.router.navigate(['/']);
    else this.snack.open('Falha no login com Google', 'Fechar', { duration: 3000 });
  }
}
