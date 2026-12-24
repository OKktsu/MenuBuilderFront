import { Component, Input } from '@angular/core';

/** Marca do MenuBuilder: o cardápio dobrado e o nome. */
@Component({
  selector: 'app-marca',
  standalone: true,
  template: `
    <span class="flex items-center gap-2.5">
      <svg class="h-9 w-9 shrink-0" viewBox="0 0 36 36" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#CF2E20"/>
        <path d="M18 10.5 8 8v18l10 2.5z" fill="#fff"/>
        <path d="M18 10.5 28 8v18l-10 2.5z" fill="#FBE0DC"/>
        <path d="M10.8 13.4l4.4 1.1M10.8 17.4l4.4 1.1M10.8 21.4l4.4 1.1" stroke="#CF2E20" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
      @if (!compacta) {
        <span class="font-display text-xl leading-none text-slate-900">MenuBuilder</span>
      }
    </span>
  `
})
export class MarcaComponent {
  @Input() compacta = false;
}
