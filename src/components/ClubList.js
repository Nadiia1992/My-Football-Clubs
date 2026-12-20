import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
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
        ...new Set(clubs
            .filter(club => !filters.country || club.country === filters.country)
            .map(club => club.city))
    ];
    let filteredClubs = clubs.filter(club => {
        const countryMatch = !filters.country || club.country === filters.country;
        const cityMatch = !filters.city || club.city === filters.city;
        const favoriteMatch = !filters.showFavorites || club.isFavorite === true;
        return countryMatch && cityMatch && favoriteMatch;
    });
    // Сортування за роком заснування
    if (filters.sort === 'asc') {
        filteredClubs = [...filteredClubs].sort((a, b) => a.founded - b.founded);
    }
    if (filters.sort === 'desc') {
        filteredClubs = [...filteredClubs].sort((a, b) => b.founded - a.founded);
    }
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "card filters-panel", children: [_jsx("h3", { children: "\u0424\u0456\u043B\u044C\u0442\u0440\u0430\u0446\u0456\u044F \u0442\u0430 \u0441\u043E\u0440\u0442\u0443\u0432\u0430\u043D\u043D\u044F \u043A\u043B\u0443\u0431\u0456\u0432" }), _jsx("label", { children: "\u041E\u0431\u0440\u0430\u043D\u0456 \u043A\u043B\u0443\u0431\u0438:" }), _jsxs("select", { value: filters.showFavorites ? 'favorites' : 'all', onChange: e => filterDispatch({
                            type: 'SET_FAVORITES_ONLY',
                            payload: e.target.value === 'favorites'
                        }), children: [_jsx("option", { value: "all", children: "\u0423\u0441\u0456 \u043A\u043B\u0443\u0431\u0438" }), _jsx("option", { value: "favorites", children: "\u041B\u0438\u0448\u0435 \u043E\u0431\u0440\u0430\u043D\u0456 \u2B50" })] }), _jsx("label", { children: "\u041A\u0440\u0430\u0457\u043D\u0430:" }), _jsxs("select", { value: filters.country, onChange: e => filterDispatch({
                            type: 'SET_COUNTRY',
                            payload: e.target.value
                        }), children: [_jsx("option", { value: "", children: "\u0423\u0441\u0456 \u043A\u0440\u0430\u0457\u043D\u0438" }), countries.map(country => (_jsx("option", { value: country, children: country }, country)))] }), _jsx("label", { children: "\u041C\u0456\u0441\u0442\u043E:" }), _jsxs("select", { value: filters.city, onChange: e => filterDispatch({
                            type: 'SET_CITY',
                            payload: e.target.value
                        }), children: [_jsx("option", { value: "", children: "\u0423\u0441\u0456 \u043C\u0456\u0441\u0442\u0430" }), cities.map(city => (_jsx("option", { value: city, children: city }, city)))] }), _jsx("label", { children: "\u0421\u043E\u0440\u0442\u0443\u0432\u0430\u043D\u043D\u044F \u0437\u0430 \u0440\u043E\u043A\u043E\u043C \u0437\u0430\u0441\u043D\u0443\u0432\u0430\u043D\u043D\u044F:" }), _jsxs("select", { value: filters.sort, onChange: e => filterDispatch({
                            type: 'SET_SORT',
                            payload: e.target.value
                        }), children: [_jsx("option", { value: "none", children: "\u0411\u0435\u0437 \u0441\u043E\u0440\u0442\u0443\u0432\u0430\u043D\u043D\u044F" }), _jsx("option", { value: "asc", children: "\u0412\u0456\u0434 \u0441\u0442\u0430\u0440\u0438\u0445 \u0434\u043E \u043D\u043E\u0432\u0438\u0445" }), _jsx("option", { value: "desc", children: "\u0412\u0456\u0434 \u043D\u043E\u0432\u0438\u0445 \u0434\u043E \u0441\u0442\u0430\u0440\u0438\u0445" })] }), _jsx("button", { onClick: () => filterDispatch({ type: 'RESET_FILTERS' }), children: "\u0421\u043A\u0438\u043D\u0443\u0442\u0438 \u0444\u0456\u043B\u044C\u0442\u0440\u0438" })] }), _jsx("div", { className: "grid", children: filteredClubs.map(club => (_jsx(ClubItem, { clubId: club.id }, club.id))) }), filteredClubs.length === 0 && (_jsx("div", { className: "card", children: _jsx("p", { children: "\u041A\u043B\u0443\u0431\u0456\u0432 \u043D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E." }) }))] }));
}
