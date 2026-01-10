import { Club } from '../app/types';

export type Action =
  | { type: 'ADD'; payload: Club }
  | { type: 'UPDATE'; payload: Club }
  | { type: 'DELETE'; payload: string }
  | { type: 'LOAD'; payload: Club[] };

// reducer — это функция, которая описывает как должно 
// изменяться состояние в ответ на некоторое действие.
export function clubsReducer(state: Club[], action: Action): Club[] {
  switch (action.type) {
    case 'ADD':
      return [...state, action.payload];

    case 'UPDATE':
      return state.map(c => c.id === action.payload.id ? action.payload : c);

    case 'DELETE':
      return state.filter(c => c.id !== action.payload);

    case 'LOAD':
      return action.payload;

    default:
      return state;
  }
}
