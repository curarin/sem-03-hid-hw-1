import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Backend } from './shared/backend';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('activeTogether2026');
  public backend = inject(Backend);
  ngOnInit() {
    this.backend.getCourses();
    this.backend.getRegistrations()
  }
}
