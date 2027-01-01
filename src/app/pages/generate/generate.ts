import { Component, signal, inject, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ingredient } from '../../shared/models/recipe.model';
import { INGREDIENTS } from '../../shared/data/ingredients';
import { HeaderTheme } from '../../shared/services/header-theme';
import { Preferences } from './preferences/preferences';
import { Loading } from './loading/loading';
import { Results, RecipeResult } from './results/results';
import { RecipeDetail } from './recipe-detail/recipe-detail';
import { ErrorPopup } from './error-popup/error-popup';

@Component({
  selector: 'app-generate',
  imports: [
    FormsModule,
    Preferences,
    Loading,
    Results,
    RecipeDetail,
    ErrorPopup
  ],
  templateUrl: './generate.html',
  styleUrl: './generate.scss'
})
export class Generate implements OnDestroy {
  private headerTheme = inject(HeaderTheme);
  private loadingTimer: ReturnType<typeof setTimeout> | null = null;

  currentStep = signal<
    'ingredients' | 'preferences' | 'loading' | 'results' | 'detail'
  >('ingredients');

  showError = signal(false);
  ingredients = signal<Ingredient[]>([]);
  selectedRecipe = signal<RecipeResult | null>(null);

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
    this.showError.set(false);
    this.resetEditing();
    this.headerTheme.setDarkLogo();
    this.currentStep.set('preferences');
    window.scrollTo(0, 0);
  }

  /**
   * Returns to the ingredient selection.
   */
  showIngredients(): void {
    this.clearLoadingTimer();
    this.showError.set(false);
    this.selectedRecipe.set(null);
    this.headerTheme.setDarkLogo();
    this.currentStep.set('ingredients');
    window.scrollTo(0, 0);
  }

  /**
   * Opens the loading screen and simulates recipe generation.
   */
  showLoading(): void {
    this.clearLoadingTimer();
    this.showError.set(false);
    this.headerTheme.setLightLogo();
    this.currentStep.set('loading');
    window.scrollTo(0, 0);

    this.loadingTimer = setTimeout(() => {
      this.loadingTimer = null;
      this.checkGenerationResult();
    }, 3000);
  }

  /**
   * Simulates the recipe generation response for testing.
   */
  checkGenerationResult(): void {
    if (this.ingredients().length < 2) {
      this.showErrorPopup();
      return;
    }

    this.showResults();
  }

  /**
   * Displays the error popup.
   */
  showErrorPopup(): void {
    this.clearLoadingTimer();
    this.showError.set(true);
  }

  /**
   * Closes the error popup and returns to preferences.
   */
  closeErrorPopup(): void {
    this.showError.set(false);
    this.showPreferences();
  }

  /**
   * Closes the error popup and returns to the ingredients.
   */
  backToIngredients(): void {
    this.showIngredients();
  }

  /**
   * Displays the generated recipe results.
   */
  showResults(): void {
    this.showError.set(false);
    this.selectedRecipe.set(null);
    this.headerTheme.setLightLogo();
    this.currentStep.set('results');
    window.scrollTo(0, 0);
  }

  /**
   * Opens the selected recipe detail page.
   * @param recipe The selected recipe.
   */
  showRecipeDetail(recipe: RecipeResult): void {
    this.selectedRecipe.set(recipe);
    this.headerTheme.setDarkLogo();
    this.currentStep.set('detail');
    window.scrollTo(0, 0);
  }

  /**
   * Clears the active loading timer.
   */
  clearLoadingTimer(): void {
    if (this.loadingTimer !== null) {
      clearTimeout(this.loadingTimer);
      this.loadingTimer = null;
    }
  }

  /**
   * Clears the loading timer and resets the header theme.
   */
  ngOnDestroy(): void {
    this.clearLoadingTimer();
    this.headerTheme.setDarkLogo();
  }
}