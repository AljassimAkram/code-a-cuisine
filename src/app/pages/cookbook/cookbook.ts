import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Location } from '@angular/common';

interface Cuisine {
  id: string;
  name: string;
  emoji: string;
  image: string;
}

interface PopularRecipe {
  id: number;
  title: string;
  cookingTime: number;
  likes: number;
}

@Component({
  selector: 'app-cookbook',
  imports: [RouterLink],
  templateUrl: './cookbook.html',
  styleUrl: './cookbook.scss'
})
export class Cookbook {
  constructor(private location: Location) {}

  cuisines = signal<Cuisine[]>([
    {
      id: 'italian',
      name: 'Italian cuisine',
      emoji: '',
      image: 'images/img/italien-card.png'
    },
    {
      id: 'german',
      name: 'German cuisine',
      emoji: '',
      image: 'images/img/german-card.png'
    },
    {
      id: 'japanese',
      name: 'Japanese cuisine',
      emoji: '',
      image: 'images/img/japanese-card.png'
    },
    {
      id: 'gourmet',
      name: 'Gourmet cuisine',
      emoji: '',
      image: 'images/img/gourmet-card.png'
    },
    {
      id: 'indian',
      name: 'Indian cuisine',
      emoji: '',
      image: 'images/img/indian-card.png'
    },
    {
      id: 'fusion',
      name: 'Fusion cuisine',
      emoji: '',
      image: 'images/img/fusion-card.png'
    }
  ]);

  popularRecipes = signal<PopularRecipe[]>([
    {
      id: 1,
      title: 'Pasta with spinach and cherry tomatoes',
      cookingTime: 20,
      likes: 66
    },
    {
      id: 2,
      title: 'Low Carb Vegan No-Bake Paleo Bars',
      cookingTime: 35,
      likes: 57
    },
    {
      id: 3,
      title: 'Chocolate banana pancakes',
      cookingTime: 30,
      likes: 42
    }
  ]);

  /**
   * Returns to the previous page.
   */
  goBack(): void {
    this.location.back();
  }
}