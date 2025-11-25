import React from "react";
import { Link } from "react-router-dom";


export default function Home() {
return (
<div>
<h1 className="text-xl font-bold mb-4">Главная страница</h1>
<div className="flex flex-col gap-2">
<Link className="underline" to="/about">Перейти на О нас</Link>
<Link className="underline" to="/contacts">Перейти на Контакты</Link>
</div>
</div>
);
}