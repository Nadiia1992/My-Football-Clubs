import { useContext } from 'react';
import { ClubsContext } from '../context/ClubsContext';
import { ClubItem } from './ClubItem';

export function ClubList() {
  // useContext — это хук для чтения данных из Context.
  // подписывает компонент на изменения Context и 
  // автоматически вызывает ререндер при изменении данных
  const { clubs } = useContext(ClubsContext);

  return (
    <div className="grid">
      {clubs.map(club => (
        <ClubItem key={club.id} clubId={club.id} />
      ))}
    </div>
  );
}
