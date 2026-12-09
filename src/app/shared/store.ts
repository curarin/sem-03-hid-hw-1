import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Store {
  courses = signal<any>([]);
  registrations = signal<any>([]);
}
