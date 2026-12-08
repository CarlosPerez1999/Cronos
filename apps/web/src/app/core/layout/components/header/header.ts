import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
  host: {
    'class': 'flex justify-center items-center w-full h-16 bg-emerald-500'
  },
})
export class Header {
  protected title:string = "Cronos"
}
