import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { DxTextBoxModule, DxButtonModule } from 'devextreme-angular';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, DxTextBoxModule, DxButtonModule],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h2>🎬 CinePlay</h2>
        <h3>Criar conta</h3>

        <div class="field">
          <label>Nome</label>
          <dx-text-box [(value)]="name" placeholder="Seu nome" />
        </div>

        <div class="field">
          <label>E-mail</label>
          <dx-text-box [(value)]="email" mode="email" placeholder="seu@email.com" />
        </div>

        <div class="field">
          <label>Senha</label>
          <dx-text-box [(value)]="password" mode="password" placeholder="Mínimo 6 caracteres" />
        </div>

        <p class="error" *ngIf="error">{{ error }}</p>

        <dx-button
          text="Cadastrar"
          type="default"
          stylingMode="contained"
          [width]="'100%'"
          [disabled]="loading"
          (onClick)="register()"
        />

        <p class="link">Já tem conta? <a routerLink="/auth/login">Entrar</a></p>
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
export class RegisterComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  name = '';
  email = '';
  password = '';
  error = '';
  loading = false;

  register() {
    if (!this.name || !this.email || !this.password) {
      this.error = 'Preencha todos os campos';
      return;
    }
    this.loading = true;
    this.error = '';
    this.auth.register(this.name, this.email, this.password).subscribe({
      next: () => this.router.navigate(['/movies']),
      error: (err) => {
        this.error = err.error?.message ?? 'Erro ao cadastrar';
        this.loading = false;
      },
    });
  }
}
