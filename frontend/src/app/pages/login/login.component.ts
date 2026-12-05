import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  erroLogin = ''; 
  perfilSelecionado = 'morador';
  carregando: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  selecionarPerfil(perfil: string) {
    this.perfilSelecionado = perfil;
    this.erroLogin = '';
  }

  fazerLogin(cpf: string, senha: string) {
    if (cpf.trim() === '' || senha.trim() === '') {
      this.erroLogin = 'Preencha os campos para realizar o login.';
      return; 
    } 

    this.erroLogin = '';
    this.carregando = true;
    const cpfLimpo = cpf.replace(/\D/g, '');
    
    this.authService.fazerLoginNoDjango(cpfLimpo, senha).subscribe({
      next: (resposta) => {
        this.carregando = false;
        localStorage.setItem('token', resposta.access);
        if (resposta.refresh) {
          localStorage.setItem('refresh_token', resposta.refresh);
        }
        this.router.navigate(['/dashboard']);
      },
      error: (erro) => {
        this.carregando = false;
        if (erro?.status === 401) {
          this.erroLogin = 'CPF ou senha incorretos. Tente novamente.';
        } else if (erro?.status === 429) {
          this.erroLogin = 'Muitas tentativas de login. Aguarde um minuto e tente novamente.';
        } else if (erro?.name === 'TimeoutError') {
          this.erroLogin = 'Servidor iniciando (cold start). Aguarde alguns segundos e tente novamente.';
        } else if (erro?.status === 0) {
          this.erroLogin = 'Não foi possível conectar ao servidor. Verifique sua conexão ou política de CORS.';
        } else if (erro?.status >= 500) {
          this.erroLogin = 'Erro interno no servidor. Tente novamente em instantes.';
        } else {
          this.erroLogin = 'Não foi possível concluir o login. Verifique os dados e tente novamente.';
        }
      }
    });
  }
}
