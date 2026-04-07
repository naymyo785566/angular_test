import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListingsPage } from './listings-page/listings-page';
import { NavBar } from './nav-bar/nav-bar';





@Component({
  selector: 'app-root',
  imports: [ListingsPage, RouterOutlet, NavBar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('buy-and-sell');
}
