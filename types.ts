import React from 'react';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating?: number;
  isPopular?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string; // URL or icon name identifier
  image: string;
}

export interface Review {
  id: string;
  name: string;
  comment: string;
  rating: number;
  date: string;
}

export interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}