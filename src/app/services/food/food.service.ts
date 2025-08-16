import { Injectable } from '@angular/core';
import { Foods } from '../../shared/model/food';
import { Tag } from '../../shared/model/Tag';

@Injectable({
  providedIn: 'root',
})
export class FoodService {
  constructor() {}

  getFoodById(id: number): Foods {
    return this.getAll().find((food) => food.id == id)!;
  }

  getAllFoodByTag(tag: string): Foods[] {
    return tag == 'All'
      ? this.getAll()
      : this.getAll().filter((food) => food.tags?.includes(tag));

    // if (tag == 'All') {
    //   return this.getAll();
    // } else {
    //   return this.getAll().filter((food) => food.tags?.includes(tag));
    // }
  }

  getAllTag(): Tag[] {
    return [
      { name: 'All', count: 12 },
      { name: 'Fastfood', count: 4 },
      { name: 'Dinner', count: 2 },
      { name: 'Lunch', count: 4 },
      { name: 'Pizza', count: 1 },
      { name: 'Chinies', count: 1 },
      { name: 'Ice-Cream', count: 1 },
      { name: 'South-Indian', count: 1 },
    ];
  }

  getAll(): Foods[] {
    return [
      {
        id: 1,
        name: 'Veg-Thali ',
        cookTime: '12-20',
        price: 20,
        favorite: false,
        origins: ['india'],
        stars: 4.9,
        imageUrl: '/assets/1.jpeg',
        tags: ['Veg', 'Dinner', 'Lunch'],
      },

      {
        id: 2,
        name: 'pizza pepperoni',
        cookTime: '10-20',
        price: 10,
        favorite: true,
        origins: ['itly'],
        stars: 4.5,
        imageUrl: '/assets/2.jpg',
        tags: ['Fastfood', 'Pizza', 'Lunch'],
      },

      {
        id: 3,
        name: 'Manchurian ',
        cookTime: '15-20',
        price: 5,
        favorite: false,
        origins: ['Maharastra'],
        stars: 4.5,
        imageUrl: '/assets/3.jpg',
        tags: ['Fastfood', 'Manchurian', 'Chinies'],
      },

      {
        id: 4,
        name: 'Burger ',
        cookTime: '5-10',
        price: 8,
        favorite: false,
        origins: ['England'],
        stars: 4.5,
        imageUrl: '/assets/4.jpg',
        tags: ['Fastfood', 'Pizza', 'Lunch'],
      },

      {
        id: 5,
        name: 'French-Fries',
        cookTime: '20-25',
        price: 80,
        favorite: false,
        origins: ['America'],
        stars: 4.5,
        imageUrl: '/assets/5.jpg',
        tags: ['Fastfood', 'French-Fries'],
      },

      {
        id: 6,
        name: ' Biryani',
        cookTime: '30-35',
        price: 250,
        favorite: false,
        origins: ['itly'],
        stars: 4.5,
        imageUrl: '/assets/6.jpg',
        tags: ['Dinner', 'Biryani', 'Lunch'],
      },

      {
        id: 7,
        name: ' Ice-Cream',
        cookTime: '5-10',
        price: 70,
        favorite: false,
        origins: ['itly'],
        stars: 4.5,
        imageUrl: '/assets/7.jpg',
        tags: ['Ice-Cream', 'Chocolate'],
      },

      {
        id: 8,
        name: 'Pani-puri',
        cookTime: '5-10',
        price: 50,
        favorite: false,
        origins: ['itly'],
        stars: 4.5,
        imageUrl: '/assets/8.jpg',
        tags: ['Fast-food', 'Chocolate'],
      },
      {
        id: 9,
        name: ' Momos',
        cookTime: '5-10',
        price: 100,
        favorite: false,
        origins: ['itly'],
        stars: 4.5,
        imageUrl: '/assets/9.jpeg',
        tags: ['Momos', 'Fast-Food'],
      },

      {
        id: 10,
        name: ' Idli',
        cookTime: '5-10',
        price: 60,
        favorite: false,
        origins: ['itly'],
        stars: 4.5,
        imageUrl: '/assets/10.jpg',
        tags: ['Idli', 'South-Indian'],
      },

      {
        id: 11,
        name: ' Pav-Bhaji',
        cookTime: '5-10',
        price: 60,
        favorite: false,
        origins: ['itly'],
        stars: 4.5,
        imageUrl: '/assets/11.jpg',
        tags: ['Pav-Bhavi', 'Fast-Food'],
      },

      {
        id: 12,
        name: ' Vada-Pav',
        cookTime: '5-10',
        price: 15,
        favorite: false,
        origins: ['itly'],
        stars: 4.5,
        imageUrl: '/assets/12.jpg',
        tags: ['Vada-Pav', 'Fast-Food'],
      },
    ];
  }
}
