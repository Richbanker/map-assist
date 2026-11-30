import { useFavoritesStore } from '../useFavoritesStore';
import type { Place } from '../../types';

const place = (id: string): Place => ({
  id,
  name: 'Place ' + id,
  description: '',
  category: 'culture',
  coordinates: [55, 37],
  address: '',
  rating: 4,
  isFavorite: false,
  images: [],
  tags: [],
  createdAt: '2026-01-01',
  updatedAt: '2026-01-01'
});

describe('useFavoritesStore', () => {
  beforeEach(() => {
    useFavoritesStore.getState().clearFavorites();
  });

  afterEach(() => {
    useFavoritesStore.getState().clearFavorites();
    localStorage.removeItem('favorites-storage');
  });

  it('does not add a second place with the same ID', () => {
    const { addToFavorites, isFavorite } = useFavoritesStore.getState();
    addToFavorites(place('a'));
    addToFavorites({ ...place('a'), name: 'Renamed' });
    expect(useFavoritesStore.getState().favorites).toEqual([place('a')]);
    expect(isFavorite('a')).toBe(true);
  });

  it('removes only the requested ID and leaves other places intact', () => {
    const { addToFavorites, removeFromFavorites, isFavorite } = useFavoritesStore.getState();
    addToFavorites(place('a'));
    addToFavorites(place('b'));
    removeFromFavorites('unknown');
    expect(useFavoritesStore.getState().favorites).toHaveLength(2);
    removeFromFavorites('a');
    expect(isFavorite('a')).toBe(false);
    expect(isFavorite('b')).toBe(true);
    expect(useFavoritesStore.getState().favorites).toEqual([place('b')]);
  });

  it('clears all favorites', () => {
    const { addToFavorites, clearFavorites, isFavorite } = useFavoritesStore.getState();
    addToFavorites(place('a'));
    addToFavorites(place('b'));
    clearFavorites();
    expect(useFavoritesStore.getState().favorites).toEqual([]);
    expect(isFavorite('a')).toBe(false);
    expect(isFavorite('b')).toBe(false);
  });
});
