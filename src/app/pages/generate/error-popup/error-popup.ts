import { Component, output } from '@angular/core';

@Component({
  selector: 'app-error-popup',
  imports: [],
  templateUrl: './error-popup.html',
  styleUrl: './error-popup.scss'
})
export class ErrorPopup {
  close = output<void>();
  back = output<void>();

  /**
   * Closes the error popup.
   */
  closePopup(): void {
    this.close.emit();
  }

  /**
   * Returns to the ingredient selection.
   */
  goBack(): void {
    this.back.emit();
  }
}