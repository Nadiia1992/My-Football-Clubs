export interface Club {
  id: string;
  name: string;
  city: string;
  country: string;
  founded: number;
  isFavorite?: boolean;
}


export type Action =
  | { type: 'ADD'; payload: Club }
  | { type: 'UPDATE'; payload: Club }
  | { type: 'DELETE'; payload: string }
  | { type: 'LOAD'; payload: Club[] }
  | { type: 'TOGGLE_FAVORITE'; payload: string };



export interface FilterState {
  country: string;
  city: string;
  showFavorites: boolean;
  sort: 'none' | 'asc' | 'desc';
  
}


export type FilterAction =
  | { type: 'SET_COUNTRY'; payload: string }
  | { type: 'SET_CITY'; payload: string }
  | { type: 'SET_SORT'; payload: FilterState['sort'] }
  | { type: 'RESET_FILTERS' }
  | { type: 'SET_FAVORITES_ONLY'; payload: boolean };


