import { Component, signal, output } from '@angular/core';

@Component({
  selector: 'app-preferences',
  imports: [],
  templateUrl: './preferences.html',
  styleUrl: './preferences.scss',
})
export class Preferences {
  back = output<void>();
  generateRecipe = output<void>();
  portions = signal(2);
  cooks = signal(1);

  selectedCookingTime = signal('');
  selectedCuisine = signal('');
  selectedDiet = signal('');

  cookingTimes = [
    { name: 'Quick', duration: 'up to 20min' },
    { name: 'Medium', duration: '25-40min' },
    { name: 'Complex', duration: 'over 45min' },
  ];

  cuisines = ['German', 'Italian', 'Indian', 'Japanese', 'Gourmet', 'Fusion'];

  diets = ['Vegetarian', 'Vegan', 'Keto', 'No preferences'];

  /**
   * Increases the number of portions.
   */
  increasePortions(): void {
    this.portions.update((value) => value + 1);
  }

  /**
   * Decreases the number of portions.
   */
  decreasePortions(): void {
    this.portions.update((value) => Math.max(1, value - 1));
  }

  /**
   * Increases the number of cooks.
   */
  increaseCooks(): void {
    this.cooks.update((value) => value + 1);
  }

  /**
   * Decreases the number of cooks.
   */
  decreaseCooks(): void {
    this.cooks.update((value) => Math.max(1, value - 1));
  }

  /**
   * Selects or deselects a cooking time.
   * @param time The selected cooking time.
   */
  selectCookingTime(time: string): void {
    this.selectedCookingTime.update((value) => (value === time ? '' : time));
  }

  /**
   * Selects or deselects a cuisine.
   * @param cuisine The selected cuisine.
   */
  selectCuisine(cuisine: string): void {
    this.selectedCuisine.update((value) => (value === cuisine ? '' : cuisine));
  }

  /**
   * Selects or deselects a diet preference.
   * @param diet The selected diet.
   */
  selectDiet(diet: string): void {
    this.selectedDiet.update((value) => (value === diet ? '' : diet));
  }

  /**
   * Returns to the ingredient selection.
   */
  goBack(): void {
    this.back.emit();
  }

  /**
   * Starts the recipe generation.
   */
  startGeneration(): void {
    this.generateRecipe.emit();
  }
}
