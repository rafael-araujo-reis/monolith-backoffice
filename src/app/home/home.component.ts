import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { HttpClient } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  user: any;
  portfolios: any[] = [];
  loading = false;

  constructor(private auth: AuthService, private http: HttpClient, private snack: MatSnackBar) {}

  ngOnInit() {
    this.user = this.auth.currentUser;
    this.loadPortfolios();
  }

  loadPortfolios() {
    this.loading = true;
    const uid = this.user?.uid;
    this.http.get<any[]>(`api/portfolios?ownerUid=${uid}`)
      .subscribe(data => {
        this.portfolios = data;
        this.loading = false;
      }, () => {
        this.snack.open('Erro ao carregar carteiras', 'Fechar', { duration: 3000 });
        this.loading = false;
      });
  }

  logout() {
    this.auth.logout();
  }
}
