import { renderHook, act } from '@testing-library/react';
import { usePlacesStore } from '../usePlacesStore';
import { Place } from '../../types';

const mockPlace: Place = {
  id: '1',
  name: 'Test Place',
  description: 'Test Description',
  category: 'restaurant',
  coordinates: [55.7558, 37.6176],
  address: 'Test Address',
  rating: 4.5,
  images: [],
  tags: [],
  createdAt: '2024-01-01',
  updatedAt: '2024-01-01',
  isFavorite: false
};

describe('usePlacesStore', () => {
  beforeEach(() => {
    const { result } = renderHook(() => usePlacesStore());
    act(() => {
      result.current.resetToInitial();
    });
  });

  test('should add a place', () => {
    const { result } = renderHook(() => usePlacesStore());

    act(() => {
      result.current.addPlace({
        name: mockPlace.name,
        description: mockPlace.description,
        category: mockPlace.category,
        coordinates: mockPlace.coordinates,
        address: mockPlace.address,
        rating: mockPlace.rating,
        images: mockPlace.images,
        tags: mockPlace.tags,
        isFavorite: mockPlace.isFavorite
      });
    });

    expect(result.current.places.length).toBe(1);
    expect(result.current.places[0].name).toBe('Test Place');
  });

  test('should remove a place', () => {
    const { result } = renderHook(() => usePlacesStore());

    act(() => {
      result.current.addPlace({
        name: mockPlace.name,
        description: mockPlace.description,
        category: mockPlace.category,
        coordinates: mockPlace.coordinates,
        address: mockPlace.address,
        rating: mockPlace.rating,
        images: mockPlace.images,
        tags: mockPlace.tags,
        isFavorite: mockPlace.isFavorite
      });
    });
    const id = result.current.places[0].id;
    act(() => {
      result.current.deletePlace(id);
    });
    expect(result.current.places.length).toBe(0);
  });

  test('should update a place', () => {
    const { result } = renderHook(() => usePlacesStore());

    act(() => {
      result.current.addPlace({
        name: mockPlace.name,
        description: mockPlace.description,
        category: mockPlace.category,
        coordinates: mockPlace.coordinates,
        address: mockPlace.address,
        rating: mockPlace.rating,
        images: mockPlace.images,
        tags: mockPlace.tags,
        isFavorite: mockPlace.isFavorite
      });
    });
    const id = result.current.places[0].id;
    act(() => {
      result.current.updatePlace(id, { name: 'Updated Place' });
    });
    expect(result.current.places[0].name).toBe('Updated Place');
  });

  test('restores initial places for a two-character search', async () => {
    const previous = usePlacesStore.getState();
    try {
      await act(async () => {
        usePlacesStore.setState({ initialPlaces: [mockPlace], places: [], isSearching: true });
        await usePlacesStore.getState().searchPlaces('  ab  ');
      });
      expect(usePlacesStore.getState().places).toEqual([mockPlace]);
      expect(usePlacesStore.getState().isSearching).toBe(false);
    } finally {
      act(() => usePlacesStore.setState(previous));
    }
  });

  test('keeps the selected place in sync when edited', () => {
    act(() => {
      usePlacesStore.setState({ places: [mockPlace], selectedPlace: mockPlace });
      usePlacesStore.getState().updatePlace(mockPlace.id, { name: 'Renamed' });
    });
    const { places, selectedPlace } = usePlacesStore.getState();
    expect(places[0].name).toBe('Renamed');
    expect(selectedPlace?.name).toBe('Renamed');
    expect(mockPlace.name).toBe('Test Place');
  });

  test('toggles favorite in both the list and selection', () => {
    act(() => {
      usePlacesStore.setState({ places: [mockPlace], selectedPlace: mockPlace });
      usePlacesStore.getState().toggleFavorite(mockPlace.id);
    });
    expect(usePlacesStore.getState().places[0].isFavorite).toBe(true);
    expect(usePlacesStore.getState().selectedPlace?.isFavorite).toBe(true);
    act(() => usePlacesStore.getState().toggleFavorite(mockPlace.id));
    expect(usePlacesStore.getState().places[0].isFavorite).toBe(false);
    expect(usePlacesStore.getState().selectedPlace?.isFavorite).toBe(false);
  });

  test('preserves selection when another place is deleted and clears it when selected place is deleted', () => {
    const other: Place = { ...mockPlace, id: '2' };
    act(() => {
      usePlacesStore.setState({ places: [mockPlace, other], selectedPlace: mockPlace });
      usePlacesStore.getState().deletePlace(other.id);
    });
    expect(usePlacesStore.getState().places).toEqual([mockPlace]);
    expect(usePlacesStore.getState().selectedPlace).toEqual(mockPlace);
    act(() => usePlacesStore.getState().deletePlace(mockPlace.id));
    expect(usePlacesStore.getState().places).toEqual([]);
    expect(usePlacesStore.getState().selectedPlace).toBeNull();
  });
});
