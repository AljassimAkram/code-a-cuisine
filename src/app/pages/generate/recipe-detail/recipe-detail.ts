import { Component, input, output, signal } from '@angular/core';
import { Ingredient } from '../../../shared/models/recipe.model';

@Component({
  selector: 'app-recipe-detail',
  imports: [],
  templateUrl: './recipe-detail.html',
  styleUrl: './recipe-detail.scss'
})
export class RecipeDetail {
  back = output<void>();

  title = input('');
  cookingTime = input(0);
  portions = input(2);

  isFavorite = signal(false);

  ingredients = signal<Ingredient[]>([
    { name: 'Pasta', amount: 200, unit: 'g' },
    { name: 'Spinach', amount: 100, unit: 'g' },
    { name: 'Cherry tomatoes', amount: 150, unit: 'g' },
    { name: 'Olive oil', amount: 2, unit: 'tbsp' },
    { name: 'Garlic', amount: 2, unit: 'piece' }
  ]);

  instructions = signal<string[]>([
    'Cook the pasta according to the package instructions.',
    'Wash the spinach and cherry tomatoes.',
    'Heat the olive oil in a pan and add the garlic.',
    'Add the tomatoes and spinach and cook for a few minutes.',
    'Mix the cooked pasta with the vegetables and serve.'
  ]);

  /**
   * Adds or removes the recipe from favorites.
   */
  toggleFavorite(): void {
    this.isFavorite.update(value => !value);
  }

  /**
   * Returns to the recipe results.
   */
  goBack(): void {
    this.back.emit();
  }
}