import { useState, useContext } from 'react';
import { v4 as uuid } from 'uuid';
import Swal from 'sweetalert2';
import { ClubsContext } from '../context/ClubsContext';

export function ClubForm() {
  // useContext — это хук для чтения данных из Context.
  // подписывает компонент на изменения Context и 
  // автоматически вызывает ререндер при изменении данных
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
      title: 'Клуб добавлен',
      timer: 1500,
      showConfirmButton: false
    });

    setForm({ name: '', city: '', country: '', founded: '' });
  };

  return (
    <div className="card">
      <input placeholder="Название" value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Город" value={form.city}
        onChange={e => setForm({ ...form, city: e.target.value })} />
      <input placeholder="Страна" value={form.country}
        onChange={e => setForm({ ...form, country: e.target.value })} />
      <input type="number" placeholder="Год основания" value={form.founded}
        onChange={e => setForm({ ...form, founded: e.target.value })} />
      <button onClick={submit}>Добавить</button>
    </div>
  );
}
