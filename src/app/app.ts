import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  sidebarAberta = false;

  readonly menuItems = [
    {
      label: 'Alunos',
      descricao: 'Cadastros e consultas',
      route: '/',
      disabled: false
    },
    {
      label: 'Turmas',
      descricao: 'Organização acadêmica',
      route: null,
      disabled: true
    },
    {
      label: 'Professores',
      descricao: 'Equipe pedagógica',
      route: null,
      disabled: true
    },
    {
      label: 'Relatórios',
      descricao: 'Indicadores e impressões',
      route: null,
      disabled: true
    },
    {
      label: 'Configurações',
      descricao: 'Parâmetros do sistema',
      route: null,
      disabled: true
    }
  ];

  abrirSidebar(): void {
    this.sidebarAberta = true;
  }

  fecharSidebar(): void {
    this.sidebarAberta = false;
  }
}
