import { Component, signal } from '@angular/core';
import { email, form, required } from '@angular/forms/signals';
import { Input } from '../../../../shared/components/input/input';
import { Icon } from '../../../../shared/components/icon/icon';

interface LoginData {
  email: string;
  password: string;
}

@Component({
  imports: [Input, Icon],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
  host: {
    class: 'grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 items-center justify-center h-screen bg-mauve-200 ',
  },
})
export class Login {
  loginModel = signal<LoginData>({
    email: '',
    password: '',
  });

  loginForm = form(this.loginModel, (schemaPath) => {
    (required(schemaPath.email, { message: 'Email is required.' }),
      email(schemaPath.email, { message: 'Enter a valid email.' }),
      required(schemaPath.password, { message: 'Password is required.' }));
  });

  onSubmit(event: Event) {
    event.preventDefault();
  }
}
