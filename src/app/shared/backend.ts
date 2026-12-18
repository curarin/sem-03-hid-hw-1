import { inject, Injectable } from '@angular/core';
import { Store } from './store';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Backend {
  private http = inject(HttpClient);
  public store = inject(Store);
  readonly backendPort = environment.BACKEND_PORT;

  public getCourses() {
    this.http
      .get<any>(`http://localhost:${this.backendPort}/courses?_expand=eventLocation`)
      .subscribe((data) => {
        this.store.courses.set(data);
      });
  }

  public getRegistrations() {
    this.http
      .get<any>(`http://localhost:${this.backendPort}/registrations?_expand=course`)
      .subscribe((data) => {
        this.store.registrations.set(data);
      });
  }

  public addRegistration(registration: any) {
    this.http
      .post(`http://localhost:${this.backendPort}/registrations`, registration)
      .subscribe((_) => {
        this.getRegistrations();
      });
  }
}
