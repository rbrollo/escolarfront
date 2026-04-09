import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-create-button',
  standalone: true,
  templateUrl: './create-button.component.html',
  styleUrl: './create-button.component.css'
})
export class CreateButtonComponent {
  @Input() label = 'Cadastrar';
  @Input() disabled = false;
  @Output() action = new EventEmitter<void>();

  onClick(): void {
    if (this.disabled) {
      return;
    }

    this.action.emit();
  }
}
