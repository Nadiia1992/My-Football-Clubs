import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ClubForm } from '../components/ClubForm';
import { ClubList } from '../components/ClubList';
import { ClubsProvider } from '../context/ClubsContext';
export default function App() {
    return (_jsxs("div", { className: "app", children: [_jsx("h1", { children: "\u26BD \u0424\u0443\u0442\u0431\u043E\u043B\u044C\u043D\u0456 \u043A\u043B\u0443\u0431\u0438" }), _jsxs(ClubsProvider, { children: [_jsx(ClubForm, {}), _jsx(ClubList, {})] })] }));
}
