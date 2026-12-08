import { Component } from '@angular/core';
import { Header } from '../components/header/header';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [Header, RouterOutlet],
  selector: 'app-main-layout',
  styleUrl: './main-layout.css',
  templateUrl: './main-layout.html',
  host:{
    class: 'w-full '
  }
})
export class MainLayout {}
