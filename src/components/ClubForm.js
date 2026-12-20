import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
    return (_jsxs("div", { className: "card", children: [_jsx("input", { placeholder: "\u041D\u0430\u0437\u0432\u0430", value: form.name, onChange: e => setForm({ ...form, name: e.target.value }) }), _jsx("input", { placeholder: "\u041C\u0456\u0441\u0442\u043E", value: form.city, onChange: e => setForm({ ...form, city: e.target.value }) }), _jsx("input", { placeholder: "\u041A\u0440\u0430\u0457\u043D\u0430", value: form.country, onChange: e => setForm({ ...form, country: e.target.value }) }), _jsx("input", { type: "number", placeholder: "\u0420\u0456\u043A \u0437\u0430\u0441\u043D\u0443\u0432\u0430\u043D\u043D\u044F", value: form.founded, onChange: e => setForm({ ...form, founded: e.target.value }) }), _jsx("button", { onClick: submit, children: "\u0414\u043E\u0434\u0430\u0442\u0438" })] }));
}
