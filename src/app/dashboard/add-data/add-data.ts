import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '../../shared/store';
import { Backend } from '../../shared/backend';

@Component({
  selector: 'app-add-data',
  imports: [ReactiveFormsModule],
  templateUrl: './add-data.html',
  styleUrl: './add-data.scss',
})
export class AddData {
  private fb = inject(FormBuilder);
  public store = inject(Store);
  private backend = inject(Backend);
  public signupForm: any;

  ngOnInit() {
    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      birthdate: ['', Validators.required],
      courseId: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.signupForm.valid) {
      console.log("Is valid");
      this.backend.addRegistration(this.signupForm.value);
    }
  }
}
