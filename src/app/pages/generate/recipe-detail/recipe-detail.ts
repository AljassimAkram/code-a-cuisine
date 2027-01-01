import { Component, input, output, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Ingredient } from '../../../shared/models/recipe.model';

interface Nutrition {
  energy: number;
  protein: number;
  fat: number;
  carbs: number;
}

interface CookingStep {
  title: string;
  description: string;
  chef: number;
}

@Component({
  selector: 'app-recipe-detail',
  imports: [RouterLink],
  templateUrl: './recipe-detail.html',
  styleUrl: './recipe-detail.scss'
})
export class RecipeDetail {
  back = output<void>();
  regenerate = output<void>();

  title = input('');
  cookingTime = input(0);
  portions = input(2);
  cooks = input(2);
  source = input<'results' | 'cookbook'>('results');

  isFavorite = signal(false);
  likes = signal(66);

  chefs = computed(() =>
    Array.from({ length: this.cooks() }, (_, index) => index + 1)
  );

  selectedPreferences = signal<string[]>([
    'Vegetarian',
    'Quick',
    'Italian'
  ]);

  nutrition = signal<Nutrition>({
    energy: 520,
    protein: 18,
    fat: 24,
    carbs: 58
  });

  ingredients = signal<Ingredient[]>([
    { name: 'Pasta noodles', amount: 80, unit: 'g' },
    { name: 'Baby spinach', amount: 100, unit: 'g' },
    { name: 'Cherry tomatoes', amount: 150, unit: 'g' },
    { name: 'Egg', amount: 1, unit: 'piece' }
  ]);

  extraIngredients = signal<Ingredient[]>([
    { name: 'Parmesan cheese', amount: 40, unit: 'g' },
    { name: 'Olive oil', amount: 30, unit: 'ml' },
    {
      name: 'Herbs (dry basil, oregano, garlic)',
      amount: null,
      unit: ''
    }
  ]);

  directions = signal<CookingStep[]>([
    {
      title: 'Cook the pasta',
      description: 'Cook pasta noodles in boiling salted water until al dente. Drain the pasta and reserve some of the pasta water.',
      chef: 1
    },
    {
      title: 'Make the sauce',
      description: 'Heat olive oil in a pan over medium heat. Add garlic and cherry tomatoes. Cook until the tomatoes soften.',
      chef: 2
    },
    {
      title: 'Finish the pasta',
      description: 'Add the spinach to the sauce and cook until wilted. Mix in the cooked pasta and some reserved pasta water.',
      chef: 1
    },
    {
      title: 'Make the sauce',
      description: 'Lower the heat, stir in the egg and grated Parmesan cheese. Season with herbs and serve.',
      chef: 2
    }
  ]);

  /**
   * Toggles the favorite state and updates the like count.
   */
  toggleFavorite(): void {
    this.isFavorite.update(value => !value);
    this.likes.update(count =>
      this.isFavorite() ? count + 1 : Math.max(0, count - 1)
    );
  }

  /**
   * Returns to the previous recipe overview.
   */
  goBack(): void {
    this.back.emit();
  }

  /**
   * Starts a new recipe generation.
   */
  generateNewRecipes(): void {
    this.regenerate.emit();
  }
}