import React from 'react';
import { useShop } from '../context/ShopContext';
import {
  Sparkles,
  Laptop,
  Shirt,
  Home,
  HeartHandshake,
  Dumbbell,
  BookOpen,
} from 'lucide-react';

const CATEGORY_ICONS = {
  all: Sparkles,
  electronics: Laptop,
  fashion: Shirt,
  home: Home,
  beauty: HeartHandshake,
  sports: Dumbbell,
  lifestyle: BookOpen,
};

export const CategoryPills = () => {
  const { categories, selectedCategory, setSelectedCategory } = useShop();

  return (
    <div className="category-pills-row">
      {categories.map(cat => {
        const IconComponent = CATEGORY_ICONS[cat.id] || Sparkles;
        const isActive = selectedCategory === cat.id;

        return (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`cat-pill ${isActive ? 'active' : ''}`}
          >
            <IconComponent size={16} />
            <span>{cat.name}</span>
            <span className="cat-pill-count">{cat.count}</span>
          </button>
        );
      })}
    </div>
  );
};
