import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useReducer, useEffect } from 'react';
import { clubsReducer, filtersReducer } from './clubsReducer';
// createContext — створює глобальний контекст
export const ClubsContext = createContext({});
const loadFromStorage = () => {
    const data = localStorage.getItem('clubs');
    return data ? JSON.parse(data) : [];
};
// Початкові налаштування фільтрів
const initialFilters = {
    country: '',
    city: '',
    sort: 'none',
    showFavorites: false
};
// Завантаження фільтрів із LocalStorage
const loadFilters = () => {
    const data = localStorage.getItem('clubFilters');
    return data ? { ...initialFilters, ...JSON.parse(data) } : initialFilters;
};
export function ClubsProvider({ children }) {
    // useReducer — це React-хук для керування складним станом
    // через reducer, альтернатива useState.
    // dispatch — це функція, яка відправляє дію (action)
    // у reducer, щоб змінити стан.
    // useReducer спрацьовує один раз до першого рендерингу!
    const [clubs, dispatch] = useReducer(clubsReducer, [], loadFromStorage);
    // Доданий useReducer для фільтрації та сортування
    const [filters, filterDispatch] = useReducer(filtersReducer, initialFilters, loadFilters);
    const favoriteCount = clubs.filter(club => club.isFavorite === true).length;
    useEffect(() => {
        localStorage.setItem('clubs', JSON.stringify(clubs));
    }, [clubs]);
    // Збереження фільтрів у LocalStorage
    useEffect(() => {
        localStorage.setItem('clubFilters', JSON.stringify(filters));
    }, [filters]);
    // Компонент-провайдер - обгортає весь додаток і робить дані
    // доступними для всіх вкладених компонентів.
    return (_jsx(ClubsContext.Provider, { value: {
            clubs,
            dispatch,
            filters,
            filterDispatch,
            favoriteCount
        }, children: children }));
}
