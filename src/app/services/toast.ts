import { Injectable, signal } from '@angular/core';
import { PopUp } from '../Interfaces/PopUp';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  toastType = signal<string>('');
  toastTitle = signal<string>('');
  toastMessage = signal<string>('');

  build(toast: PopUp) {
    this.toastTitle.set(toast.title);
    this.toastMessage.set(toast.message);
  }
}
