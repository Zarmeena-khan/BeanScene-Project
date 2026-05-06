import { useMemo } from 'react';

export function useFilter(recipes, filters) {
  return useMemo(() => {
    let filtered = [...recipes];

    // Category filter
    if (filters.category && filters.category !== 'all') {
      filtered = filtered.filter(
        recipe => recipe.category === filters.category
      );
    }

    // Mood filter
    if (filters.mood && filters.mood.length > 0) {
      filtered = filtered.filter(recipe =>
        recipe.mood.some(m => filters.mood.includes(m))
      );
    }

    // Strength filter
    if (filters.strength && filters.strength !== 'all') {
      filtered = filtered.filter(
        recipe => recipe.strength === filters.strength
      );
    }

    // Serving temperature filter
    if (filters.servingTemp && filters.servingTemp !== 'all') {
      filtered = filtered.filter(
        recipe => recipe.servingTemp === filters.servingTemp
      );
    }

    // Search filter
    if (filters.search && filters.search.trim()) {
      const query = filters.search.toLowerCase();
      filtered = filtered.filter(recipe =>
        recipe.name.toLowerCase().includes(query) ||
        recipe.description.toLowerCase().includes(query) ||
        recipe.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Sorting
    if (filters.sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (filters.sortBy === 'time') {
      filtered.sort((a, b) => a.prepTime - b.prepTime);
    } else if (filters.sortBy === 'reviews') {
      filtered.sort((a, b) => b.reviews - a.reviews);
    }

    return filtered;
  }, [recipes, filters]);
}
