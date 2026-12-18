import { applyFilters, getUniqueCategories, getUniqueTags, sortPlaces } from './filters';
import type { Place } from '../types';

const base: Place = {
  id: '1',
  name: 'Кофейня Север',
  description: 'Свежий кофе',
  category: 'cafe',
  coordinates: [55.75, 37.61],
  address: 'Лесная улица',
  rating: 4.8,
  isFavorite: false,
  images: [],
  tags: ['кофе', 'завтрак'],
  createdAt: '2024-01-01',
  updatedAt: '2024-01-01',
};

const places: Place[] = [
  { ...base, id: '2', name: 'Парк', category: 'nature', tags: ['прогулка'], rating: 4.9 },
  base,
  { ...base, id: '3', name: 'Кофейня Юг', rating: 3.5, tags: ['кофе'] },
];

describe('place filters', () => {
  it('combines category, rating, tags and normalized search', () => {
    expect(
      applyFilters(places, {
        category: 'cafe',
        rating: 4.5,
        tags: ['завтрак', 'терраса'],
        searchQuery: '  СЕВЕР  ',
      }).map((place) => place.id)
    ).toEqual(['1']);
  });

  it('returns an empty array when no place meets the filters', () => {
    expect(applyFilters(places, { category: 'shop' })).toEqual([]);
  });

  it('includes a rating equal to the minimum', () => {
    expect(applyFilters(places, { rating: 4.8 }).map((place) => place.id)).toEqual(['2', '1']);
  });

  it('does not mutate the original list when sorting', () => {
    const input = [...places].reverse();
    expect(sortPlaces(input, 'rating').map((place) => place.id)).toEqual(['2', '1', '3']);
    expect(input.map((place) => place.id)).toEqual(['3', '1', '2']);
  });
});

describe('filter options and secondary sorting', () => {
  it('deduplicates categories and tags, including repeated tags within a place', () => {
    const input = [...places, { ...base, id: '4', tags: ['кофе', 'кофе', 'терраса'] }];
    expect(getUniqueCategories(input)).toEqual(['nature', 'cafe']);
    expect(getUniqueTags(input)).toEqual(['прогулка', 'кофе', 'завтрак', 'терраса']);
    expect(getUniqueCategories([])).toEqual([]);
    expect(getUniqueTags([])).toEqual([]);
  });

  it('matches address, description and tags independently of the name', () => {
    const input: Place[] = [
      { ...base, id: 'address', address: 'Набережная', description: '', tags: [] },
      { ...base, id: 'description', address: '', description: 'Вид на набережную', tags: [] },
      { ...base, id: 'tag', address: '', description: '', tags: ['Набережная'] },
      { ...base, id: 'other', address: '', description: '', tags: [] },
    ];
    expect(applyFilters(input, { searchQuery: '  НАБЕРЕЖН  ' }).map(place => place.id))
      .toEqual(['address', 'description', 'tag']);
  });

  it('sorts by newest creation instant even across time zone offsets', () => {
    const input = [
      { ...base, id: 'older', createdAt: '2024-01-02T00:30:00+03:00' },
      { ...base, id: 'newer', createdAt: '2024-01-01T22:00:00Z' },
      { ...base, id: 'oldest', createdAt: '2023-12-31T23:59:59Z' },
    ];
    expect(sortPlaces(input, 'createdAt').map(place => place.id)).toEqual(['newer', 'older', 'oldest']);
    expect(input.map(place => place.id)).toEqual(['older', 'newer', 'oldest']);
  });
});
