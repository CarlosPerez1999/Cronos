import { Component } from '@angular/core';
import { Header } from '../components/header/header';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from '../components/sidebar/sidebar';

@Component({
  imports: [Header, RouterOutlet, Sidebar],
  selector: 'app-main-layout',
  styleUrl: './main-layout.css',
  templateUrl: './main-layout.html',
  host:{
    class: 'flex flex-col '
  }
})
export class MainLayout {}
