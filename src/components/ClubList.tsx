import { useContext } from 'react';
import { ClubsContext } from '../context/ClubsContext';
import { ClubItem } from './ClubItem';

export function ClubList() {
  // useContext — це хук для читання даних із Context.
  // підписує компонент на зміни Context і
  // автоматично викликає ререндер при зміні даних
  const { clubs, filters, filterDispatch } = useContext(ClubsContext);

  // Отримуємо унікальний список країн
  const countries = [...new Set(clubs.map(club => club.country))];

  // Отримуємо міста вибраної країни
  const cities = [
    ...new Set(
      clubs
        .filter(club =>
          !filters.country || club.country === filters.country
        )
        .map(club => club.city)
    )
  ];

  let filteredClubs = clubs.filter(club => {
    const countryMatch =
      !filters.country || club.country === filters.country;

    const cityMatch =
      !filters.city || club.city === filters.city;

    const favoriteMatch =
      !filters.showFavorites || club.isFavorite === true;

    return countryMatch && cityMatch && favoriteMatch;
  });

  // Сортування за роком заснування
  if (filters.sort === 'asc') {
    filteredClubs = [...filteredClubs].sort(
      (a, b) => a.founded - b.founded
    );
  }

  if (filters.sort === 'desc') {
    filteredClubs = [...filteredClubs].sort(
      (a, b) => b.founded - a.founded
    );
  }

  return (
    <>
      {/* Панель фільтрації та сортування */}
      <div className="card filters-panel">
        <h3>Фільтрація та сортування клубів</h3>
        <label>Обрані клуби:</label>
        <select
          value={filters.showFavorites ? 'favorites' : 'all'}
          onChange={e =>
            filterDispatch({
              type: 'SET_FAVORITES_ONLY',
              payload: e.target.value === 'favorites'
            })
          }
        >
          <option value="all">Усі клуби</option>
          <option value="favorites">Лише обрані ⭐</option>
        </select>

        <label>Країна:</label>
        <select
          value={filters.country}
          onChange={e =>
            filterDispatch({
              type: 'SET_COUNTRY',
              payload: e.target.value
            })
          }
        >
          <option value="">Усі країни</option>

          {countries.map(country => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>

        <label>Місто:</label>
        <select
          value={filters.city}
          onChange={e =>
            filterDispatch({
              type: 'SET_CITY',
              payload: e.target.value
            })
          }
        >
          <option value="">Усі міста</option>

          {cities.map(city => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>

        <label>Сортування за роком заснування:</label>
        <select
          value={filters.sort}
          onChange={e =>
            filterDispatch({
              type: 'SET_SORT',
              payload: e.target.value as 'none' | 'asc' | 'desc'
            })
          }
        >
          <option value="none">Без сортування</option>
          <option value="asc">Від старих до нових</option>
          <option value="desc">Від нових до старих</option>
        </select>

        <button
          onClick={() =>
            filterDispatch({ type: 'RESET_FILTERS' })
          }
        >
          Скинути фільтри
        </button>
      </div>

      {/* Список футбольних клубів */}
      <div className="grid">
        {filteredClubs.map(club => (
          <ClubItem key={club.id} clubId={club.id} />
        ))}
      </div>

      {filteredClubs.length === 0 && (
        <div className="card">
          <p>Клубів не знайдено.</p>
        </div>
      )}
    </>
  );
}
