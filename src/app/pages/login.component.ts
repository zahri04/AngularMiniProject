import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../services/auth.service';
import { MatCard } from '@angular/material/card';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,MatCard, ReactiveFormsModule, RouterModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  form;
  hide = true;
  errorMsg = '';

  constructor(private fb: FormBuilder, private router: Router, private auth: AuthService) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  login() {
    this.errorMsg = '';
    if (this.form.valid) {
      const email: string = this.form.value.email ?? '';
      const password: string = this.form.value.password ?? '';
    
      if (this.auth.login(email, password)) {
        this.router.navigate(['/dashboard']);
      } else {
        this.errorMsg = 'Email ou mot de passe incorrect.';
      }
    }
  }
}
