import { inject, Injectable } from '@angular/core';
import { Store } from './store';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Backend {
  private http = inject(HttpClient);
  public store = inject(Store);

  public getCourses() {
    this.http.get<any>('http://localhost:5000/courses?_expand=eventLocation').subscribe((data) => {
      this.store.courses.set(data);
    });
  }

  public getRegistrations() {
    this.http
      .get<any>('http://localhost:5000/registrations?_expand=course')
      .subscribe((data) => {
        this.store.registrations.set(data);
      });
  }

  public addRegistration(registration: any) {
    this.http.post('http://localhost:5000/registrations', registration).subscribe((_) => {
      this.getRegistrations();
    });
  }
}
