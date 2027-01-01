import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ingredient } from '../../shared/models/recipe.model';
import { INGREDIENTS } from '../../shared/data/ingredients';
import { Preferences } from './preferences/preferences';

@Component({
  selector: 'app-generate',
  imports: [FormsModule, Preferences],
  templateUrl: './generate.html',
  styleUrl: './generate.scss'
})
export class Generate {
  currentStep = signal<'ingredients' | 'preferences'>('ingredients');

  ingredients = signal<Ingredient[]>([]);

  newName = '';
  newAmount: number | null = 100;
  newUnit: Ingredient['unit'] = 'g';

  editingIndex: number | null = null;
  editAmount: number | null = null;
  editUnit: Ingredient['unit'] = 'g';

  /**
   * Adds a new ingredient to the list.
   */
  addIngredient(): void {
    if (!this.isValidIngredient()) return;

    const ingredient: Ingredient = {
      name: this.newName.trim(),
      amount: this.newAmount,
      unit: this.newUnit
    };

    this.ingredients.update(list => [...list, ingredient]);
    this.resetForm();
  }

  /**
   * Checks whether the ingredient inputs are valid.
   */
  isValidIngredient(): boolean {
    return !!this.newName.trim() &&
      this.newAmount !== null &&
      this.newAmount > 0 &&
      !!this.newUnit;
  }

  /**
   * Activates inline editing for an ingredient.
   * @param index The ingredient index.
   */
  editIngredient(index: number): void {
    const ingredient = this.ingredients()[index];
    if (!ingredient) return;

    this.editingIndex = index;
    this.editAmount = ingredient.amount;
    this.editUnit = ingredient.unit;
  }

  /**
   * Saves the edited amount and unit.
   * @param index The ingredient index.
   */
  saveIngredient(index: number): void {
    if (this.editAmount === null || this.editAmount <= 0 ||
        !this.editUnit || this.editingIndex !== index) return;

    this.ingredients.update(list =>
      list.map((item, i) => i === index
        ? { ...item, amount: this.editAmount, unit: this.editUnit }
        : item)
    );

    this.resetEditing();
  }

  /**
   * Removes an ingredient from the list.
   * @param index The ingredient index.
   */
  removeIngredient(index: number): void {
    this.ingredients.update(list =>
      list.filter((_, i) => i !== index)
    );

    this.resetEditing();
  }

  /**
   * Resets the new ingredient input fields.
   */
  resetForm(): void {
    this.newName = '';
    this.newAmount = 100;
    this.newUnit = 'g';
  }

  /**
   * Resets the inline editing state.
   */
  resetEditing(): void {
    this.editingIndex = null;
    this.editAmount = null;
    this.editUnit = 'g';
  }

  /**
   * Returns matching ingredient suggestions.
   */
  getSuggestions(): string[] {
    const search = this.newName.trim().toLowerCase();
    if (!search) return [];

    return INGREDIENTS.filter(ingredient =>
      ingredient.toLowerCase().startsWith(search)
    ).slice(0, 5);
  }

  /**
   * Selects an ingredient from the suggestions.
   * @param ingredient The selected ingredient name.
   */
  selectIngredient(ingredient: string): void {
    this.newName = ingredient;
  }

  /**
   * Opens the preferences step.
   */
  showPreferences(): void {
    if (this.ingredients().length === 0) return;
    this.resetEditing();
    this.currentStep.set('preferences');
    window.scrollTo(0, 0);
  }

  /**
   * Returns to the ingredient selection.
   */
  showIngredients(): void {
    this.currentStep.set('ingredients');
    window.scrollTo(0, 0);
  }
}