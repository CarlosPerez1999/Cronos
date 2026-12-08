import { Component, CUSTOM_ELEMENTS_SCHEMA, input, booleanAttribute } from '@angular/core';

@Component({
  selector: 'app-icon',
  standalone: true,
  templateUrl: './icon.html',
  styleUrl: './icon.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
   host: {
    class: 'inline-flex items-center justify-center aspect-square shrink-0 leading-none size-6',
  },
})
export class Icon {
  icon = input.required<string>();
  size = input<number | string>(24);
  inline = input(false, { transform: booleanAttribute });
  rotate = input<string | number | undefined>(undefined);
  flip = input<'horizontal' | 'vertical' | 'horizontal,vertical' | undefined>(undefined);
}
