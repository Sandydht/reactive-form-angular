import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-my-form-component',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './my-form-component.html',
  styleUrl: './my-form-component.css'
})
export class MyFormComponent {
  useForm: FormGroup;
  tableData: string[] = [];

  constructor(
    private readonly formBuilder: FormBuilder
  ) {
    this.useForm = this.formBuilder.group({
      name: ['', Validators.required]
    });
  }

  onReset(): void {
    this.useForm.reset(); 
  }

  onSubmit(): void {
    this.tableData.push(this.useForm.get('name')?.value);
    this.useForm.reset();
  }
}
