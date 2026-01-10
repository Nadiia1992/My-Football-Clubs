import { createContext, useReducer, ReactNode, useEffect } from 'react';
import { Club } from '../app/types';
import { clubsReducer, Action } from './clubsReducer';

// React Context — это механизм глобального доступа к данным, 
// который позволяет передавать значения через дерево компонентов, 
// не прокидывая props вручную на каждом уровне.
interface ContextType {
  clubs: Club[];
  dispatch: React.Dispatch<Action>;
}

// createContext — создаёт глобальный контекст
export const ClubsContext = createContext<ContextType>({} as ContextType);

const loadFromStorage = (): Club[] => {
  const data = localStorage.getItem('clubs');
  return data ? JSON.parse(data) : [];
};

export function ClubsProvider({ children }: { children: ReactNode }) {

  // useReducer — это React-хук для управления сложным состоянием 
  // через reducer, альтернатива useState.
  // dispatch — это функция, которая отправляет действие (action) 
  // в reducer, чтобы изменить состояние.
  // useReducer срабатывает один раз до первого рендеринга!
  const [clubs, dispatch] = useReducer(clubsReducer, [], loadFromStorage);

  useEffect(() => {
    localStorage.setItem('clubs', JSON.stringify(clubs));
  }, [clubs]);

  // Компонент-провайдер - оборачивает всё приложение делает данные 
  // доступными всем вложенным компонентам.
  return (
    <ClubsContext.Provider value={{ clubs, dispatch }}>
      {children}
    </ClubsContext.Provider>
  );
}
