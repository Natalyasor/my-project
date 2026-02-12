import React from "react";
import {Link} from "react-router-dom";
import LanguageSwitcher from "../components/LanguageSwitcher";

const Contacts = () => {
    return (
        <div className="container mx-auto px-4 py-4 min-h-screen">
 <div>
 <img src= "/myFon.svg" alt="Фонове зображення"className="w-full object-cover"/>
        </div>
         <div className="section1 bg-black mx-auto px-5 py-6 ">
                 <div className="flex justify-end mb-4">
           <LanguageSwitcher/>
        </div>
    <div className="p-6 bg-stone-900 box-shadow rounded-lg text-center">
      <h2 className="text-hell-pink lg:text-3xl md:xl font-serif">Сороколіт Наталія</h2>
      <p className="mb-6 text-hell-green font-medium lg:text-xl md:text-sm mt-4">
        Оберіть зручний спосіб для швидкого замовлення або консультації:
      </p>

      <div className="flex justify-center gap-4">
        {/* Telegram */}
        <a
          href="https://t.me/@Natalia_Sorokolit" // 🔹 заміни на свій username
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-500 hover:bg-blue-600 text-milch px-5 py-3 rounded-lg shadow-md transition"
        >
          Написати у Telegram
        </a>

        {/* Viber */}
        <a
          href="viber://chat?number=%2B380676999827" // 🔹 заміни на свій номер
          className="bg-purple-500 hover:bg-purple-600 text-milch px-5 py-3 rounded-lg shadow-md transition"
        >
          Написати у Viber
        </a>
      </div>

      {/* Додатково — телефон/email */}
      <div className="mt-6 text-gray-600">
        <p>📞 Телефон: <a href="tel:+380676999827" className="text-milch">+380 676999827</a></p>
        <p>📧 Email: <a href="mailto:natalyasor110983@gmail.com" className="text-milch">natalyasor110983@gmail.com</a></p>
      </div>
    </div>
<div className="flex text-center justify-center mt-10">
    <Link to ='/Homepage' className="bg-gold lg:py-2 md:py-1 lg:px-6 md:px-3 lg:text-lg md:text-sm text-green-800 font-bold hover:text-milch rounded transition duration-500 w-1/3">Повернутися на головну</Link>
</div>
 </div>
 <div>
 <img src= "/myFon.svg" alt="Фонове зображення"className="w-full object-cover"/>
        </div>
        </div>
    );
};
export default Contacts;