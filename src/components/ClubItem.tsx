import { useContext, useState } from 'react';
import Swal from 'sweetalert2';
import { ClubsContext } from '../context/ClubsContext';

export function ClubItem({ clubId }: { clubId: string }) {
  // useContext — це хук для читання даних із Context.
  // підписує компонент на зміни Context і
  // автоматично викликає ререндер при зміні даних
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
      title: 'Клуб оновлено',
      timer: 1500,
      showConfirmButton: false
    });
  };

  const remove = async () => {
    const result = await Swal.fire({
      title: 'Видалити клуб?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Так',
      cancelButtonText: 'Скасувати'
    });

    if (result.isConfirmed) {
      dispatch({ type: 'DELETE', payload: club.id });

      Swal.fire({
        icon: 'success',
        title: 'Клуб видалено',
        timer: 1500,
        showConfirmButton: false
      });
    }
  };

    // Додавання або видалення клубу з обраного
  const toggleFavorite = () => {
    dispatch({
      type: 'TOGGLE_FAVORITE',
      payload: club.id
    });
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
          <div className="card-actions">
            <button onClick={save}>Зберегти</button>
          </div>
        </>
      ) : (
        <>
          <h3>{club.name}</h3>
          <p>{club.city}, {club.country}</p>
          <p>Засновано: {club.founded}</p>
                   <div className="card-actions">
            <button
              className="icon-btn"
              onClick={toggleFavorite}
              title="Додати або видалити з обраного"
            >
              {club.isFavorite ? '⭐' : '☆'}
            </button>

            <button className="icon-btn" onClick={() => setEdit(true)}>✏️</button>
            <button className="icon-btn" onClick={remove}>🗑️</button>
          </div>
        </>
      )}
    </div>
  );
}