import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
  host: {
    class: 'flex justify-between px-3 items-center w-full h-16 bg-mauve-800',
  },
})
export class Header {
  protected title: string = 'CRONOS';
}
