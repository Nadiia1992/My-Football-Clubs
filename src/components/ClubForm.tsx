import { useState, useContext } from 'react';
import { v4 as uuid } from 'uuid';
import Swal from 'sweetalert2';
import { ClubsContext } from '../context/ClubsContext';

export function ClubForm() {
  // useContext — це хук для читання даних із Context.
  // підписує компонент на зміни Context і
  // автоматично викликає ререндер при зміні даних
  const { dispatch } = useContext(ClubsContext);

  const [form, setForm] = useState({
    name: '',
    city: '',
    country: '',
    founded: ''
  });

  const submit = () => {
    dispatch({
      type: 'ADD',
      payload: {
        id: uuid(),
        name: form.name,
        city: form.city,
        country: form.country,
        founded: +form.founded
      }
    });

    Swal.fire({
      icon: 'success',
      title: 'Клуб додано',
      timer: 1500,
      showConfirmButton: false
    });

    setForm({ name: '', city: '', country: '', founded: '' });
  };

  return (
    <div className="card">
      <input placeholder="Назва" value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Місто" value={form.city}
        onChange={e => setForm({ ...form, city: e.target.value })} />
      <input placeholder="Країна" value={form.country}
        onChange={e => setForm({ ...form, country: e.target.value })} />
      <input type="number" placeholder="Рік заснування" value={form.founded}
        onChange={e => setForm({ ...form, founded: e.target.value })} />
      <button onClick={submit}>Додати</button>
    </div>
  );
}