import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useContext, useState } from 'react';
import Swal from 'sweetalert2';
import { ClubsContext } from '../context/ClubsContext';
export function ClubItem({ clubId }) {
    // useContext — це хук для читання даних із Context.
    // підписує компонент на зміни Context і
    // автоматично викликає ререндер при зміні даних
    const { clubs, dispatch } = useContext(ClubsContext);
    const club = clubs.find(c => c.id === clubId);
    if (!club)
        return null;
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
    return (_jsx("div", { className: "card", children: edit ? (_jsxs(_Fragment, { children: [_jsx("input", { value: data.name, onChange: e => setData({ ...data, name: e.target.value }) }), _jsx("input", { value: data.city, onChange: e => setData({ ...data, city: e.target.value }) }), _jsx("input", { value: data.country, onChange: e => setData({ ...data, country: e.target.value }) }), _jsx("input", { type: "number", value: data.founded, onChange: e => setData({ ...data, founded: +e.target.value }) }), _jsx("div", { className: "card-actions", children: _jsx("button", { onClick: save, children: "\u0417\u0431\u0435\u0440\u0435\u0433\u0442\u0438" }) })] })) : (_jsxs(_Fragment, { children: [_jsx("h3", { children: club.name }), _jsxs("p", { children: [club.city, ", ", club.country] }), _jsxs("p", { children: ["\u0417\u0430\u0441\u043D\u043E\u0432\u0430\u043D\u043E: ", club.founded] }), _jsxs("div", { className: "card-actions", children: [_jsx("button", { className: "icon-btn", onClick: toggleFavorite, title: "\u0414\u043E\u0434\u0430\u0442\u0438 \u0430\u0431\u043E \u0432\u0438\u0434\u0430\u043B\u0438\u0442\u0438 \u0437 \u043E\u0431\u0440\u0430\u043D\u043E\u0433\u043E", children: club.isFavorite ? '⭐' : '☆' }), _jsx("button", { className: "icon-btn", onClick: () => setEdit(true), children: "\u270F\uFE0F" }), _jsx("button", { className: "icon-btn", onClick: remove, children: "\uD83D\uDDD1\uFE0F" })] })] })) }));
}
