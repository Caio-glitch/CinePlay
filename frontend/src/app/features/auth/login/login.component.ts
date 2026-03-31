import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { DxTextBoxModule, DxButtonModule, DxLoadIndicatorModule } from 'devextreme-angular';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, DxTextBoxModule, DxButtonModule, DxLoadIndicatorModule],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h2>🎬 Microkids</h2>
        <h3>Entrar</h3>

        <div class="field">
          <label>E-mail</label>
          <dx-text-box [(value)]="email" mode="email" placeholder="seu@email.com" />
        </div>

        <div class="field">
          <label>Senha</label>
          <dx-text-box [(value)]="password" mode="password" placeholder="••••••" />
        </div>

        <p class="error" *ngIf="error">{{ error }}</p>

        <dx-button
          text="Entrar"
          type="default"
          stylingMode="contained"
          [width]="'100%'"
          [disabled]="loading"
          (onClick)="login()"
        />

        <p class="link">Não tem conta? <a routerLink="/auth/register">Cadastre-se</a></p>
      </div>
    </div>
  `,
  styles: [`
    .auth-container { display:flex; align-items:center; justify-content:center; min-height:80vh; }
    .auth-card { background:#fff; padding:40px; border-radius:12px;
      box-shadow:0 4px 20px rgba(0,0,0,.1); width:100%; max-width:400px; }
    h2 { text-align:center; font-size:24px; margin-bottom:4px; }
    h3 { text-align:center; color:#555; font-weight:400; margin-bottom:24px; }
    .field { margin-bottom:16px; }
    .field label { display:block; font-size:13px; color:#666; margin-bottom:6px; }
    .error { color:#e74c3c; font-size:13px; margin-bottom:12px; }
    .link { text-align:center; margin-top:16px; font-size:13px; color:#666; }
    .link a { color:#3498db; text-decoration:none; }
  `],
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  error = '';
  loading = false;

  login() {
    if (!this.email || !this.password) {
      this.error = 'Preencha todos os campos';
      return;
    }else if(!this.password  && !this.email && !this.email){
      this.error = 'Dados de ADMIN: email: admin@cineplay.com, senha: 123456';
      return;
    }
    this.loading = true;
    this.error = '';
    this.auth.login(this.email, this.password).subscribe({
      next: () => this.router.navigate(['/movies']),
      error: (err) => {
        this.error = err.error?.message ?? 'Credenciais inválidas';
        this.loading = false;
      },
    });
  }
}
