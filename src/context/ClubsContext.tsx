import { createContext, useReducer, ReactNode, useEffect } from 'react';
import { Club } from '../app/types';
import { clubsReducer, Action } from './clubsReducer';

// React Context — це механізм глобального доступу до даних,
// який дозволяє передавати значення через дерево компонентів,
// не прокидаючи props вручну на кожному рівні.
interface ContextType {
  clubs: Club[];
  dispatch: React.Dispatch<Action>;
}

// createContext — створює глобальний контекст
export const ClubsContext = createContext<ContextType>({} as ContextType);

const loadFromStorage = (): Club[] => {
  const data = localStorage.getItem('clubs');
  return data ? JSON.parse(data) : [];
};

export function ClubsProvider({ children }: { children: ReactNode }) {

  // useReducer — це React-хук для керування складним станом
  // через reducer, альтернатива useState.
  // dispatch — це функція, яка відправляє дію (action)
  // у reducer, щоб змінити стан.
  // useReducer спрацьовує один раз до першого рендерингу!
  const [clubs, dispatch] = useReducer(clubsReducer, [], loadFromStorage);

  useEffect(() => {
    localStorage.setItem('clubs', JSON.stringify(clubs));
  }, [clubs]);

  // Компонент-провайдер - обгортає весь додаток і робить дані
  // доступними для всіх вкладених компонентів.
  return (
    <ClubsContext.Provider value={{ clubs, dispatch }}>
      {children}
    </ClubsContext.Provider>
  );
}