export enum Category {
  NUTRIENT = 'NUTRIENT',
  FITNESS = 'FITNESS'
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: Category;
  price: number;
  image: string;
}

export interface Developer {
  name: string;
  role: string;
  initials: string;
  email: string;
  linkedin: string;
}