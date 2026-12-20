import { createContext, useReducer, ReactNode, useEffect } from 'react';
import { Club, FilterState, FilterAction } from '../app/types';
import { clubsReducer, filtersReducer, Action } from './clubsReducer';

// React Context — це механізм глобального доступу до даних,
// який дозволяє передавати значення через дерево компонентів,
// не прокидаючи props вручну на кожному рівні.
interface ContextType {
  clubs: Club[];
  dispatch: React.Dispatch<Action>;

  // Додані дані для фільтрації та сортування
  filters: FilterState;
  filterDispatch: React.Dispatch<FilterAction>;

  // Загальна кількість обраних клубів
  favoriteCount: number;
}

// createContext — створює глобальний контекст
export const ClubsContext = createContext<ContextType>({} as ContextType);

const loadFromStorage = (): Club[] => {
  const data = localStorage.getItem('clubs');
  return data ? JSON.parse(data) : [];
};

// Початкові налаштування фільтрів
const initialFilters: FilterState = {
  country: '',
  city: '',
  sort: 'none',
  showFavorites: false
};

// Завантаження фільтрів із LocalStorage
const loadFilters = (): FilterState => {
  const data = localStorage.getItem('clubFilters');
  return data ? { ...initialFilters, ...JSON.parse(data) } : initialFilters;
};

export function ClubsProvider({ children }: { children: ReactNode }) {

  // useReducer — це React-хук для керування складним станом
  // через reducer, альтернатива useState.
  // dispatch — це функція, яка відправляє дію (action)
  // у reducer, щоб змінити стан.
  // useReducer спрацьовує один раз до першого рендерингу!
  const [clubs, dispatch] = useReducer(clubsReducer, [], loadFromStorage);

  // Доданий useReducer для фільтрації та сортування
  const [filters, filterDispatch] = useReducer(
    filtersReducer,
    initialFilters,
    loadFilters
  );


  const favoriteCount = clubs.filter(
    club => club.isFavorite === true
  ).length;

  useEffect(() => {
    localStorage.setItem('clubs', JSON.stringify(clubs));
  }, [clubs]);

  // Збереження фільтрів у LocalStorage
  useEffect(() => {
    localStorage.setItem('clubFilters', JSON.stringify(filters));
  }, [filters]);

  // Компонент-провайдер - обгортає весь додаток і робить дані
  // доступними для всіх вкладених компонентів.
  return (
    <ClubsContext.Provider
      value={{
        clubs,
        dispatch,
        filters,
        filterDispatch,
        favoriteCount
      }}
    >
      {children}
    </ClubsContext.Provider>
  );
}
