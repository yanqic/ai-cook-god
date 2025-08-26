export interface Ingredient {
  id: string;
  name: string;
  category?: string;
}

export interface Cuisine {
  id: string;
  name: string;
  description: string;
  prompt: string;
  emoji: string;
  category: 'chinese' | 'international';
}

export interface Recipe {
  title: string;
  description: string;
  ingredients: string[];
  steps: string[];
  cookingTime: string;
  servings: number;
  image?: string;
}

export interface ApiResponse {
  success: boolean;
  data?: Recipe;
  error?: string;
}