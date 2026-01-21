import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  name: string = '';
  email: string = '';

  saveFormData() {

    const formData = {
      name: this.name,
      email: this.email
    };

    localStorage.setItem('formData', JSON.stringify(formData));

    const storedData = localStorage.getItem('formData');

    console.log('Raw data from Local Storage:', storedData);

    if (storedData) {
      const parsedData = JSON.parse(storedData);
      console.log('Parsed Object:', parsedData);
      console.log('Name:', parsedData.name);
      console.log('Email:', parsedData.email);
    }
  }
}
