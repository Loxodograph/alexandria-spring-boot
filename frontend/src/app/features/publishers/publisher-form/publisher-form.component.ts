import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Publisher } from '../../../core/models/publisher.model';

@Component({
  selector: 'app-publisher-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './publisher-form.component.html',
  styleUrl: './publisher-form.component.css'
})
export class PublisherFormComponent {
  @Output() save = new EventEmitter<Publisher>();

  form = this.fb.group({
    name: ['', Validators.required]
  });

  constructor(private fb: FormBuilder) {}

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.save.emit({ name: this.form.value.name! });
    this.form.reset();
  }
}
