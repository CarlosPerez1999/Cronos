import { Component, input } from '@angular/core';
import { Field, FormField } from '@angular/forms/signals';

type InputType = 'text' | 'password' | 'email' | 'search';

@Component({
  imports: [FormField],
  selector: 'app-input',
  styleUrl: './input.css',
  templateUrl: './input.html',
  host: {
    class: 'flex flex-col w-full gap-1',
  },
})
export class Input {
  field = input.required<Field<string>>();
  type = input<InputType>('text');
  label = input.required<string>();
}
