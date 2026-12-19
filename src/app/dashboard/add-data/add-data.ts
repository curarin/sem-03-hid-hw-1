import { Component, inject, signal } from '@angular/core';
import { Store } from '../../shared/store';
import { Backend } from '../../shared/backend';

import { form, FormField, required, minLength, maxLength } from '@angular/forms/signals';

import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';

interface Registration {
  name: string;
  birthdate: Date | null;
  courseId: number | null;
  newsletter: boolean;
}

@Component({
  selector: 'app-add-data',
  imports: [
    MatSelectModule,
    MatInputModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatCheckboxModule,
    MatButtonModule,
    FormField,
  ],
  templateUrl: './add-data.html',
  styleUrl: './add-data.scss',
})
export class AddData {
  public store = inject(Store);
  private backend = inject(Backend);

  private registrationModel = signal<Registration>({
    name: '',
    birthdate: null,
    courseId: null,
    newsletter: false,
  });

  protected signupForm = form(this.registrationModel, (p) => {
    required(p.name, {
      message: 'Bitte gib einen Namen an',
    });

    minLength(p.name, 2, {
      message: 'Name muss mindestens 2 Zeichen lang sein',
    });

    maxLength(p.name, 15, {
      message: 'Name darf nicht länger als 15 Zeichen lang sein',
    });

    required(p.birthdate, {
      message: 'Bitte gib deinen Geburtstag an',
    });

    required(p.courseId, {
      message: 'Bitte wähle einen Kurs aus',
    });
  });

  onSubmit() {
    if (!this.signupForm().valid()) {
      this.signupForm().markAsTouched();
      return;
    }

    console.log('Form valid:', this.registrationModel());

    const date = this.registrationModel().birthdate!;
    const registration = {
      ...this.registrationModel(),
      birthdate: [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0'),
      ].join('-'),
    };

    this.backend.addRegistration(registration);
  }
}
