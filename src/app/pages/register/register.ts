import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { passwordMatchValidator } from '../../shared/functions/passwordMatchValidator';
import { AlertToast } from '../../shared/toasts/alert/alert';
import { Toast } from 'bootstrap';
import { PopUp } from '../../Interfaces/PopUp';
import { ToastService } from '../../services/toast';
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
  loading: boolean = false;
  toastService = inject(ToastService);
  toastContent: PopUp = {
    type: '',
    title: '',
    message: ''
  };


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

    this.loading = true;
    this.authService.register(user).subscribe({
      next: (response: any) => {
        this.authService.saveToken(response.token);
        this.loading = false;
        this.router.navigate(['/login']);
      },

      error: (error: any) => {
        this.loading = false;
        const errors = error.error.errors;
        if (errors.username) {
          this.registerForm.get('username')?.setErrors({ server: errors.username });
        }
        if (errors.email) {
          this.registerForm.get('email')?.setErrors({ server: errors.email });
        }

        this.registerForm.markAllAsTouched();
        this.toastContent.type = 'alert';
        switch (error.status) {
          case 409:
            this.toastContent.title = 'Already exist!';
            this.toastContent.message = 'Username or email already exists';
            break;

          case 400:
            this.toastContent.title = 'Error!';
            this.toastContent.message = 'Invalid data';
            break;

          case 500:
            this.toastContent.title = 'Error!';
            this.toastContent.message = 'Server error';
            break;

          default:
            this.toastContent.title = 'Error!';
            this.toastContent.message = 'Something went wrong';
        }
        
        this.toastService.build(this.toastContent);
        this.showToast();
      }
    });

  }

  showToast() {
    const toastElement = document.getElementById('liveToast');
    if (toastElement) {
      const toast = new Toast(toastElement);
      toast.show();
    }
  }
}
