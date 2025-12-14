import { Product, Category, Review } from './types';
import React from 'react';

// Using loremflickr to get relevant images based on keywords
const getImg = (keyword: string, id: string | number) => `https://loremflickr.com/500/500/${keyword}?lock=${id}`;

export const CATEGORIES: Category[] = [
  { id: 'pizza', name: 'Pizzas', icon: 'pizza', image: getImg('pizza', 1) },
  { id: 'burger', name: 'Burgers', icon: 'burger', image: getImg('burger', 2) },
  { id: 'sandwich', name: 'Sandwiches', icon: 'sandwich', image: getImg('sandwich', 3) },
  { id: 'sides', name: 'Fries & Sides', icon: 'sides', image: getImg('frenchfries', 4) },
  { id: 'bakery', name: 'Bakery', icon: 'bakery', image: getImg('croissant', 5) },
  { id: 'drinks', name: 'Drinks', icon: 'drinks', image: getImg('milkshake', 6) },
];

export const PRODUCTS: Product[] = [
  // Pizzas
  { id: 'p1', name: 'BBQ Chicken Feast', description: 'Smokey BBQ sauce, chicken, onions, cheese.', price: 1499, category: 'Pizzas', image: getImg('pizza,chicken', 10), isPopular: true, rating: 4.8 },
  { id: 'p2', name: 'Margherita Classic', description: 'Fresh basil, mozzarella, tomato sauce.', price: 1099, category: 'Pizzas', image: getImg('pizza,margherita', 11), rating: 4.5 },
  { id: 'p3', name: 'Pepperoni Overload', description: 'Double pepperoni, double cheese.', price: 1399, category: 'Pizzas', image: getImg('pizza,pepperoni', 12), isPopular: true, rating: 4.9 },
  { id: 'p4', name: 'Veggie Supreme', description: 'Mushrooms, peppers, onions, olives.', price: 1249, category: 'Pizzas', image: getImg('pizza,vegetable', 13), rating: 4.4 },
  { id: 'p5', name: 'Hawaiian Delight', description: 'Ham, pineapple, extra cheese.', price: 1349, category: 'Pizzas', image: getImg('pizza,pineapple', 14), rating: 4.2 },
  { id: 'p6', name: 'Spicy Meatball', description: 'Meatballs, jalapenos, spicy sauce.', price: 1549, category: 'Pizzas', image: getImg('pizza,meat', 15), rating: 4.7 },

  // Burgers
  { id: 'b1', name: 'The Crave Zinger', description: 'Crispy fried chicken, spicy mayo, lettuce.', price: 899, category: 'Burgers', image: getImg('burger,chicken', 20), isPopular: true, rating: 4.7 },
  { id: 'b2', name: 'Classic Beef Smash', description: 'Double beef patty, cheddar, secret sauce.', price: 999, category: 'Burgers', image: getImg('burger,beef', 21), rating: 4.6 },
  { id: 'b3', name: 'Mushroom Swiss', description: 'Grilled mushrooms, swiss cheese, beef patty.', price: 1049, category: 'Burgers', image: getImg('burger,mushroom', 22), rating: 4.4 },
  { id: 'b4', name: 'Spicy Paneer Burger', description: 'Grilled paneer patty with spicy sauce.', price: 849, category: 'Burgers', image: getImg('burger,cheese', 23), rating: 4.3 },
  { id: 'b5', name: 'Double Bacon Cheese', description: 'Two patties, crispy bacon, cheddar.', price: 1199, category: 'Burgers', image: getImg('burger,bacon', 24), isPopular: true, rating: 4.8 },
  { id: 'b6', name: 'Fish Fillet Burger', description: 'Crispy fish fillet with tartar sauce.', price: 949, category: 'Burgers', image: getImg('burger,fish', 25), rating: 4.5 },

  // Sandwiches & Wraps
  { id: 's1', name: 'Club Sandwich', description: 'Layers of chicken, egg, cheese, and veggies.', price: 799, category: 'Sandwiches', image: getImg('sandwich,club', 30), rating: 4.5 },
  { id: 's2', name: 'Spicy Chicken Wrap', description: 'Grilled chicken strips, salsa, tortilla.', price: 699, category: 'Sandwiches', image: getImg('wrap,chicken', 31), rating: 4.3 },
  { id: 's3', name: 'Tuna Melt', description: 'Tuna salad with melted cheddar cheese.', price: 749, category: 'Sandwiches', image: getImg('sandwich,tuna', 32), rating: 4.4 },
  { id: 's4', name: 'Turkey & Swiss', description: 'Roasted turkey, swiss cheese, lettuce.', price: 829, category: 'Sandwiches', image: getImg('sandwich,turkey', 33), rating: 4.6 },

  // Fries & Sides
  { id: 'f1', name: 'Loaded Cheese Fries', description: 'Golden fries topped with melted cheese & bacon.', price: 599, category: 'Fries & Sides', image: getImg('fries,cheese', 40), isPopular: true, rating: 4.8 },
  { id: 'f2', name: 'Chicken Nuggets (6pc)', description: 'Golden crispy nuggets with dip.', price: 499, category: 'Fries & Sides', image: getImg('nuggets', 41), rating: 4.2 },
  { id: 'f3', name: 'Onion Rings', description: 'Crispy battered onion rings.', price: 399, category: 'Fries & Sides', image: getImg('onionrings', 42), rating: 4.1 },
  { id: 'f4', name: 'Mozzarella Sticks', description: 'Fried cheese sticks with marinara.', price: 549, category: 'Fries & Sides', image: getImg('mozzarellasticks', 43), rating: 4.5 },

  // Bakery
  { id: 'bk1', name: 'Chocolate Lava Cake', description: 'Molten chocolate center served warm.', price: 549, category: 'Bakery Items', image: getImg('cake,chocolate', 50), isPopular: true, rating: 4.9 },
  { id: 'bk2', name: 'Glazed Donuts (Pack)', description: 'Soft, fluffy donuts with sugar glaze.', price: 699, category: 'Bakery Items', image: getImg('donuts', 51), rating: 4.6 },
  { id: 'bk3', name: 'Blueberry Muffin', description: 'Freshly baked with real blueberries.', price: 349, category: 'Bakery Items', image: getImg('muffin', 52), rating: 4.4 },
  { id: 'bk4', name: 'Butter Croissant', description: 'Flaky, buttery, and golden brown.', price: 299, category: 'Bakery Items', image: getImg('croissant', 53), rating: 4.7 },

  // Drinks
  { id: 'd1', name: 'Oreo Milkshake', description: 'Thick creamy shake with crushed Oreos.', price: 499, category: 'Drinks & Shakes', image: getImg('milkshake,oreo', 60), isPopular: true, rating: 4.8 },
  { id: 'd2', name: 'Fresh Lemonade', description: 'Zesty and refreshing cold drink.', price: 299, category: 'Drinks & Shakes', image: getImg('lemonade', 61), rating: 4.3 },
  { id: 'd3', name: 'Iced Coffee', description: 'Chilled coffee with milk and vanilla.', price: 399, category: 'Drinks & Shakes', image: getImg('icedcoffee', 62), rating: 4.5 },
  { id: 'd4', name: 'Berry Smoothie', description: 'Mixed berries blended with yogurt.', price: 599, category: 'Drinks & Shakes', image: getImg('smoothie', 63), rating: 4.7 },
];

export const REVIEWS: Review[] = [
  { id: 'r1', name: 'Sarah J.', comment: "The Zinger burger is out of this world! Crispy and juicy.", rating: 5, date: '2 days ago' },
  { id: 'r2', name: 'Michael T.', comment: "Best bakery items in town. The lava cake is a must-try.", rating: 5, date: '1 week ago' },
  { id: 'r3', name: 'Emily R.', comment: "Fast delivery and the pizza arrived piping hot. Highly recommend!", rating: 4, date: '3 weeks ago' },
];