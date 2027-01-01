import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HeaderTheme {
  private lightLogo = signal(false);

  readonly isLightLogo = this.lightLogo.asReadonly();

  /**
   * Activates the light header logo.
   */
  setLightLogo(): void {
    this.lightLogo.set(true);
  }

  /**
   * Activates the default dark header logo.
   */
  setDarkLogo(): void {
    this.lightLogo.set(false);
  }
}