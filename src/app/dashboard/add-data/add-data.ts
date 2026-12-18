import { Component, inject } from '@angular/core';
import { Store } from '../../shared/store';
import { Backend } from '../../shared/backend';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepicker, MatDatepickerInput, MatDatepickerToggle } from '@angular/material/datepicker';
import { MatListOption, MatSelectionList } from '@angular/material/list';
import { MatCheckbox } from '@angular/material/checkbox';
@Component({
  selector: 'app-add-data',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatDatepicker,
    MatSelectionList,
    MatListOption,
    MatCheckbox,
  ],
  templateUrl: './add-data.html',
  styleUrl: './add-data.scss',
})
export class AddData {
  public store = inject(Store);
  private backend = inject(Backend);

  ngOnInit() {}

  onSubmit() {
    console.log('Is valid');
    this.backend.addRegistration('yolo');
  }
}
