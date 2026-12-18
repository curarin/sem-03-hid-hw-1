import { Component, inject, signal } from '@angular/core';
import { Store } from '../../shared/store';
import { Backend } from '../../shared/backend';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle,
} from '@angular/material/datepicker';
import { MatCheckbox } from '@angular/material/checkbox';
import { form, FormField, maxLength, minLength, required } from '@angular/forms/signals';

@Component({
  selector: 'app-add-data',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatDatepicker,
    MatCheckbox,
    FormField,
  ],
  templateUrl: './add-data.html',
  styleUrl: './add-data.scss',
})
export class AddData {
  public store = inject(Store);
  private backend = inject(Backend);
  protected name = form(signal(''), (p) => {
    required(p, { message: 'Bitte gib einen Namen an' });
    minLength(p, 2, { message: 'Name muss mind. 2 Zeichen lang sein' });
    maxLength(p, 15, { message: 'Name darf nicht länger als 15 Zeichen lang sein' });
  });
  protected birthdate = form(signal(''), (p) => {
    required(p, { message: 'Bitte gib deinen Geburtstag an an' });
  });
  protected pickedCourse = form(signal(''), (p) => {
    required(p, { message: 'Bitte wähle einen Kurs aus' });
  });

  ngOnInit() {}

  onSubmit() {
    console.log('Is valid');
    this.backend.addRegistration('yolo');
  }
}
