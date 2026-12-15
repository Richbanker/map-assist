import { usePlacesStore } from '../store/usePlacesStore';
import { useFiltersStore } from '../store/useFiltersStore';
import { applyFilters } from '../utils/filters';
import PlaceCard from '../features/place/PlaceCard';

const Sidebar = () => {
  const { places, selectPlace, selectedPlace, isSearching } = usePlacesStore();
  const { filters } = useFiltersStore();
  
  const filteredPlaces = applyFilters(places, filters);

  return (
    <div className="atlas-panel atlas-places">
      <div className="p-6 border-b border-brand-border">
        <h2 className="text-xl font-bold text-brand-text-primary">
          Места рядом
          <span role="status">{isSearching ? ' — поиск…' : ` (${filteredPlaces.length})`}</span>
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4" aria-busy={isSearching}>
        {filteredPlaces.length > 0 ? (
          filteredPlaces.map((place) => (
            <PlaceCard
              key={place.id}
              place={place}
              onClick={() => selectPlace(place)}
              isSelected={selectedPlace?.id === place.id}
            />
          ))
        ) : isSearching ? null : (
          <div className="text-center py-10">
            <p className="text-brand-text-secondary">Места не найдены</p>
            <p className="text-sm text-gray-400 mt-1">Попробуйте изменить фильтры</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar; 
