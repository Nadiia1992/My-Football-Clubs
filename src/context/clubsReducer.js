// reducer — це функція, яка описує, як має
// змінюватися стан у відповідь на певну дію.
export function clubsReducer(state, action) {
    switch (action.type) {
        case 'ADD':
            return [...state, action.payload];
        case 'UPDATE':
            return state.map(c => c.id === action.payload.id ? action.payload : c);
        case 'DELETE':
            return state.filter(c => c.id !== action.payload);
        case 'LOAD':
            return action.payload;
        // Додавання або видалення клубу з обраного
        case 'TOGGLE_FAVORITE':
            return state.map(c => {
                if (c.id === action.payload) {
                    return {
                        ...c,
                        isFavorite: !c.isFavorite
                    };
                }
                else {
                    return c;
                }
            });
        default:
            return state;
    }
}
// Reducer для фільтрації та сортування
export function filtersReducer(state, action) {
    switch (action.type) {
        case 'SET_COUNTRY':
            return {
                ...state,
                country: action.payload,
                city: ''
            };
        case 'SET_CITY':
            return {
                ...state,
                city: action.payload
            };
        case 'SET_SORT':
            return {
                ...state,
                sort: action.payload
            };
        // Фільтр обраних клубів
        case 'SET_FAVORITES_ONLY':
            return {
                ...state,
                showFavorites: action.payload
            };
        case 'RESET_FILTERS':
            return {
                country: '',
                city: '',
                sort: 'none',
                showFavorites: false
            };
        default:
            return state;
    }
}
