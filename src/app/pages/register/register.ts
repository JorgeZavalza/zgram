import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { passwordMatchValidator } from '../../shared/functions/passwordMatchValidator';
import { AlertToast } from '../../shared/toasts/alert/alert';
@Component({
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule, RouterLink, AlertToast],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class RegisterPage {
  registerForm: FormGroup;
  errorMessages: any = {};
  serverError = signal<string>('');
  toastMessage: string = '';


  // TODO: Create a validator to compare both passwords
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirm_password: ['', [Validators.required, Validators.minLength(6)]],
    },
      {
        validators: passwordMatchValidator
      }
    );
  }

  onSubmit() {
    this.errorMessages = {};
    this.serverError.set('');

    if (this.registerForm.invalid) {
      return;
    }

    const user = {
      name: this.registerForm.value.name,
      email: this.registerForm.value.email,
      username: this.registerForm.value.username,
      password: this.registerForm.value.password
    }

    this.authService.register(user).subscribe({
      next: (response: any) => {
        this.authService.saveToken(response.token);
        this.router.navigate(['/feed']);
      },

      error: (error) => {
        this.errorMessages = error.error.errors;

        switch (error.status) {
          case 409:
            this.serverError.set('Username or email already exists');
            break;

          case 400:
            this.serverError.set('Invalid data');
            break;

          case 500:
            this.serverError.set('Server error');
            break;

          default:
            this.serverError.set('Something went wrong');
        }
      }
    });
  }
}
