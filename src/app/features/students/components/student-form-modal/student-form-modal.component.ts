import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { CpfMaskDirective } from '../../../../shared/directives/cpf-mask.directive';
import { StatusRegistro } from '../../models/student.model';

@Component({
  selector: 'app-student-form-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CpfMaskDirective],
  templateUrl: './student-form-modal.component.html',
  styleUrl: './student-form-modal.component.css'
})
export class StudentFormModalComponent {
  @Input({ required: true }) aberto = false;
  @Input({ required: true }) salvando = false;
  @Input({ required: true }) emEdicao = false;
  @Input({ required: true }) form!: FormGroup;
  @Input({ required: true }) statusRegistro = StatusRegistro;

  @Output() fechar = new EventEmitter<void>();
  @Output() salvar = new EventEmitter<void>();

  onFechar(): void {
    if (this.salvando) {
      return;
    }

    this.fechar.emit();
  }

  onSalvar(): void {
    this.salvar.emit();
  }
}
