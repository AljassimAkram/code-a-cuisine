import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ingredient } from '../../shared/models/recipe.model';
import { INGREDIENTS } from '../../shared/data/ingredients';

@Component({
  selector: 'app-generate',
  imports: [FormsModule],
  templateUrl: './generate.html',
  styleUrl: './generate.scss'
})
export class Generate {
  ingredients = signal<Ingredient[]>([]);

  newName = '';
  newAmount: number | null = 100;
  newUnit: Ingredient['unit'] = 'g';
  editingIndex: number | null = null;

  /**
   * Adds or updates an ingredient.
   */
  addIngredient(): void {
    if (!this.isValidIngredient()) return;

    const ingredient: Ingredient = {
      name: this.newName.trim(),
      amount: this.newAmount,
      unit: this.newUnit
    };

    this.saveIngredient(ingredient);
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
   * Saves a new or existing ingredient.
   * @param ingredient The ingredient to save.
   */
  saveIngredient(ingredient: Ingredient): void {
    const index = this.editingIndex;

    this.ingredients.update(list =>
      index === null
        ? [...list, ingredient]
        : list.map((item, i) => i === index ? ingredient : item)
    );
  }

  /**
   * Loads an ingredient into the input fields.
   * @param index The index of the ingredient to edit.
   */
  editIngredient(index: number): void {
    const ingredient = this.ingredients()[index];
    if (!ingredient) return;

    this.newName = ingredient.name;
    this.newAmount = ingredient.amount;
    this.newUnit = ingredient.unit;
    this.editingIndex = index;
  }

  /**
   * Removes an ingredient from the list.
   * @param index The index of the ingredient to remove.
   */
  removeIngredient(index: number): void {
    this.ingredients.update(list =>
      list.filter((_, i) => i !== index)
    );
    this.resetForm();
  }

  /**
   * Resets the ingredient input fields.
   */
  resetForm(): void {
    this.newName = '';
    this.newAmount = 100;
    this.newUnit = 'g';
    this.editingIndex = null;
  }

  /**
   * Returns ingredient suggestions matching the current input.
   */
  getSuggestions(): string[] {
    const search = this.newName.trim().toLowerCase();

    if (!search) return [];

    return INGREDIENTS.filter(ingredient =>
      ingredient.toLowerCase().startsWith(search)
    ).slice(0, 5);
  }

  /**
   * Selects an ingredient from the suggestion list.
   * @param ingredient The selected ingredient name.
   */
  selectIngredient(ingredient: string): void {
    this.newName = ingredient;
  }
}