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
      route: '/alunos'
    },    
    {
      label: 'Professores',
      descricao: 'Equipe pedagógica',
      route: "/professores"
    }   
  ];

  abrirSidebar(): void {
    this.sidebarAberta = true;
  }

  fecharSidebar(): void {
    this.sidebarAberta = false;
  }
}
