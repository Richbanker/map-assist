import { calculateDistance, filterPlacesByDistance, sortPlacesByDistance } from './geo';
import type { Place } from '../types';

const origin = { latitude: 0, longitude: 0 };
const place = (id: string, longitude: number): Place => ({
  id, name: id, description: '', category: 'other', coordinates: [0, longitude],
  address: '', rating: 0, isFavorite: false, images: [], tags: [],
  createdAt: '2026-01-01', updatedAt: '2026-01-01',
});

describe('geographic distances', () => {
  it('returns zero for identical coordinates', () => {
    expect(calculateDistance(55, 37, 55, 37)).toBe(0);
  });

  it('uses the short distance across the antimeridian', () => {
    expect(calculateDistance(0, 179.5, 0, -179.5)).toBeCloseTo(111.195, 2);
  });

  it('returns a finite distance for antipodal coordinates', () => {
    const distance = calculateDistance(-88.2, 0, 88.2, 180);
    expect(Number.isFinite(distance)).toBe(true);
    expect(distance).toBeCloseTo(Math.PI * 6371, 5);
  });

  it('is symmetric', () => {
    expect(calculateDistance(55, 37, 60, 30)).toBeCloseTo(calculateDistance(60, 30, 55, 37), 8);
  });

  it('includes the boundary of the requested radius', () => {
    const near = place('near', 1);
    const far = place('far', 2);
    expect(filterPlacesByDistance([near, far], origin, calculateDistance(0, 0, 0, 1))).toEqual([near]);
  });

  it('sorts a copy without changing the original order', () => {
    const far = place('far', 2);
    const near = place('near', 1);
    const places = [far, near];
    expect(sortPlacesByDistance(places, origin)).toEqual([near, far]);
    expect(places).toEqual([far, near]);
  });
});
