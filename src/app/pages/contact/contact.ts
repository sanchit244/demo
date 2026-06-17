import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactComponent {
  submitted = false;

  formData = {
    name: '',
    phone: '',
    email: '',
    city: '',
    system: '',
    message: '',
  };

  onSubmit() {
    console.log('Form submitted:', this.formData);
    this.submitted = true;
    this.formData = {
      name: '',
      phone: '',
      email: '',
      city: '',
      system: '',
      message: '',
    };
    setTimeout(() => {
      this.submitted = false;
    }, 5000);
  }
}
