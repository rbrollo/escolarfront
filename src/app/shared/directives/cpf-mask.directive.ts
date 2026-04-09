import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DestroyRef, Directive, ElementRef, HostListener, OnInit, Renderer2, inject } from '@angular/core';
import { NgControl } from '@angular/forms';

import { formatCpf, normalizeCpf } from '../utils/cpf.util';

@Directive({
  selector: 'input[appCpfMask]',
  standalone: true
})
export class CpfMaskDirective implements OnInit {
  private readonly elementRef = inject(ElementRef<HTMLInputElement>);
  private readonly renderer = inject(Renderer2);
  private readonly ngControl = inject(NgControl, { optional: true, self: true });
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.applyMask(this.ngControl?.valueAccessor ? this.ngControl.control?.value : this.input.value);

    this.ngControl?.control?.valueChanges
      ?.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => this.applyMask(value));
  }

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const value = (event.target as HTMLInputElement | null)?.value ?? '';
    const digits = normalizeCpf(value);

    if (this.ngControl?.control) {
      this.ngControl.control.setValue(digits, { emitEvent: false });
    }

    this.applyMask(digits);
  }

  @HostListener('blur')
  onBlur(): void {
    const digits = this.ngControl?.control?.value ?? this.input.value;
    this.applyMask(digits);
  }

  private applyMask(value: string | null | undefined): void {
    this.renderer.setProperty(this.input, 'value', formatCpf(value));
  }

  private get input(): HTMLInputElement {
    return this.elementRef.nativeElement;
  }
}
