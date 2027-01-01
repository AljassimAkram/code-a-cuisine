import { Component, signal, output } from '@angular/core';

export interface RecipeResult {
  id: number;
  title: string;
  cookingTime: number;
}

@Component({
  selector: 'app-results',
  imports: [],
  templateUrl: './results.html',
  styleUrl: './results.scss'
})
export class Results {
  regenerate = output<void>();
  recipeSelected = output<RecipeResult>();

  selectedPreferences = signal<string[]>([
    'Italian',
    'Quick'
  ]);

  recipes = signal<RecipeResult[]>([
    {
      id: 1,
      title: 'Pasta with spinach and cherry tomatoes',
      cookingTime: 20
    },
    {
      id: 2,
      title: 'Creamy garlic shrimp pasta',
      cookingTime: 25
    },
    {
      id: 3,
      title: 'Pasta alla Trapanese (Sicilian Tomato Pesto)',
      cookingTime: 20
    }
  ]);

  /**
   * Opens the selected recipe.
   * @param recipe The selected recipe.
   */
  viewRecipe(recipe: RecipeResult): void {
    this.recipeSelected.emit(recipe);
  }

  /**
   * Requests a new recipe generation.
   */
  generateNewRecipes(): void {
    this.regenerate.emit();
  }
}