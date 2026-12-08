import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-sidebar',
  styleUrl: './sidebar.css',
  templateUrl: './sidebar.html',
  host: {
    class:
      'flex flex-col h-screen bg-mauve-800 text-slate-100 transition-all duration-300 ease-in-out overflow-hidden shrink-0 select-none',
    '[class.w-64]': 'isHovered()',
    '[class.w-20]': '!isHovered()',
    '(mouseenter)': 'isHovered.set(true)',
    '(mouseleave)': 'isHovered.set(false)' 
  },
})
export class Sidebar {
  isHovered = signal<boolean>(false);
}
