import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from '../../../services/toast';

@Component({
  selector: 'alert-toast',
  imports: [],
  templateUrl: './alert.html',
  styleUrl: './alert.css',
})
export class AlertToast {
  toastService = inject(ToastService);
}
