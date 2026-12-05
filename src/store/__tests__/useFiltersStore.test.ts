import { useFiltersStore } from '../useFiltersStore';

describe('useFiltersStore', () => {
  beforeEach(() => {
    useFiltersStore.getState().clearFilters();
    useFiltersStore.setState({ isFiltersOpen: true });
  });

  it('updates individual filters without discarding other criteria', () => {
    const { setFilter } = useFiltersStore.getState();
    setFilter('searchQuery', 'coffee');
    setFilter('radius', 3);
    setFilter('rating', 4);

    expect(useFiltersStore.getState().filters).toEqual({
      searchQuery: 'coffee', radius: 3, rating: 4, tags: [],
    });
  });

  it('clears all active criteria without reopening a closed panel', () => {
    const { setFilter, toggleFiltersPanel, clearFilters } = useFiltersStore.getState();
    setFilter('searchQuery', 'park');
    setFilter('tags', ['outdoor']);
    setFilter('radius', 2);
    setFilter('rating', 5);
    toggleFiltersPanel();

    clearFilters();

    expect(useFiltersStore.getState().filters).toEqual({
      rating: 0, tags: [], radius: 10,
    });
    expect(useFiltersStore.getState().isFiltersOpen).toBe(false);
  });

  it('toggles panel visibility without changing the selected radius', () => {
    const { setFilter, toggleFiltersPanel } = useFiltersStore.getState();
    setFilter('radius', 7);
    toggleFiltersPanel();
    expect(useFiltersStore.getState().isFiltersOpen).toBe(false);
    toggleFiltersPanel();
    expect(useFiltersStore.getState().isFiltersOpen).toBe(true);
    expect(useFiltersStore.getState().filters.radius).toBe(7);
  });
});
