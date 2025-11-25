
import { Link } from "react-router-dom";


export default function MenuBar() {
return (
<nav className="flex gap-4 bg-gray-200 p-3 rounded-2xl shadow">
<Link to="/">Главная</Link>
<Link to="/about">О нас</Link>
<Link to="/contacts">Контакты</Link>
</nav>
);
}