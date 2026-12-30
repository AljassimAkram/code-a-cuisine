export interface Ingredient {
  amount: number | null;
  unit: 'g' | 'piece' | 'l' | 'ml' | 'tbsp' | 'tsp' | '';
  name: string;
}