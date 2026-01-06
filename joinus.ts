import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-joinus',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './joinus.html',
  styleUrl: './joinus.css'
})
export class Joinus {
  formData = {
    firstname: '',
    lastname: '',
    email: '',
    institution: ''
  };

  get fullname(): string {
    return `${this.formData.firstname} ${this.formData.lastname}`.trim();
  }

  get academicInstitution(): string {
    return this.formData.institution;
  }
}
