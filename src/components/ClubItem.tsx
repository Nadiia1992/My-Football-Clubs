import { useContext, useState } from 'react';
import Swal from 'sweetalert2';
import { ClubsContext } from '../context/ClubsContext';

export function ClubItem({ clubId }: { clubId: string }) {
  // useContext — это хук для чтения данных из Context.
  // подписывает компонент на изменения Context и 
  // автоматически вызывает ререндер при изменении данных
  const { clubs, dispatch } = useContext(ClubsContext);

  const club = clubs.find(c => c.id === clubId);
  if (!club) return null;

  const [edit, setEdit] = useState(false);
  const [data, setData] = useState(club);

  const save = () => {
    dispatch({ type: 'UPDATE', payload: data });
    setEdit(false);

    Swal.fire({
      icon: 'success',
      title: 'Клуб обновлён',
      timer: 1500,
      showConfirmButton: false
    });
  };

  const remove = async () => {
    const result = await Swal.fire({
      title: 'Удалить клуб?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Да',
      cancelButtonText: 'Отмена'
    });

    if (result.isConfirmed) {
      dispatch({ type: 'DELETE', payload: club.id });

      Swal.fire({
        icon: 'success',
        title: 'Клуб удалён',
        timer: 1500,
        showConfirmButton: false
      });
    }
  };

  return (
    <div className="card">
      {edit ? (
        <>
          <input value={data.name}
            onChange={e => setData({ ...data, name: e.target.value })} />
          <input value={data.city}
            onChange={e => setData({ ...data, city: e.target.value })} />
          <input value={data.country}
            onChange={e => setData({ ...data, country: e.target.value })} />
          <input type="number" value={data.founded}
            onChange={e => setData({ ...data, founded: +e.target.value })} />
          <button onClick={save}>Сохранить</button>
        </>
      ) : (
        <>
          <h3>{club.name}</h3>
          <p>{club.city}, {club.country}</p>
          <p>Основан: {club.founded}</p>
          <button onClick={() => setEdit(true)}>✏️</button>
          <button onClick={remove}>🗑️</button>
        </>
      )}
    </div>
  );
}
