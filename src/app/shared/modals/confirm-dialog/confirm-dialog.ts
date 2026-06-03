import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'confirm-dialog',
  imports: [],
  templateUrl: './confirm-dialog.html',
  styleUrl: './confirm-dialog.css',
})
export class ConfirmDialog {
  @Input() modalId = 'confirmModal';

  @Input() title = 'Confirm';

  @Input() message = 'Are you sure?';

  @Output() confirmed =
    new EventEmitter<void>();

  confirm() {
    this.confirmed.emit();
  }
}
