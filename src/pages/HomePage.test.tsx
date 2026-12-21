import { render } from '@testing-library/react';
import HomePage from './HomePage';
import { usePlacesStore } from '../store/usePlacesStore';

jest.mock('../components/Header', () => () => null);
jest.mock('../components/Map', () => () => null);
jest.mock('../components/Filters', () => () => null);
jest.mock('../components/Sidebar', () => () => null);
jest.mock('../components/MyLocationButton', () => () => null);

test('remounting the map page does not reset existing places', () => {
  const original = usePlacesStore.getState();
  const fetchPlaces = jest.fn(original.fetchPlaces);
  usePlacesStore.setState({ fetchPlaces });
  try {
    fetchPlaces(); // Initialization is owned by App, not HomePage.
    const first = render(<HomePage />);
    first.unmount();
    usePlacesStore.setState({ places: [] });
    const second = render(<HomePage />);
    expect(fetchPlaces).toHaveBeenCalledTimes(1);
    expect(usePlacesStore.getState().places).toEqual([]);
    second.unmount();
  } finally {
    usePlacesStore.setState(original);
  }
});
