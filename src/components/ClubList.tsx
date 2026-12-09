import { useContext } from 'react';
import { ClubsContext } from '../context/ClubsContext';
import { ClubItem } from './ClubItem';

export function ClubList() {
  // useContext — це хук для читання даних із Context.
  // підписує компонент на зміни Context і
  // автоматично викликає ререндер при зміні даних
  const { clubs } = useContext(ClubsContext);

  return (
    <div className="grid">
      {clubs.map(club => (
        <ClubItem key={club.id} clubId={club.id} />
      ))}
    </div>
  );
}