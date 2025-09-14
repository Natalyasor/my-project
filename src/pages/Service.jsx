import React from "react";
import {Link} from "react-router-dom";
import CalendarList
 from "../components/CalendarList";
import AlbomsList from "../components/AlbomsList";
import BackButton from "../components/BackButton";
import LanguageSwitcher from "../components/LanguageSwitcher";

const Service = () =>{
  return (
  <div className="container mx-auto px-4 py-4 min-h-screen">
<div>
 <img src= "/myFon.svg" alt="Фонове зображення"className="w-full object-cover"/>
        </div>
        <div className="section1 bg-black mx-auto px-5 py-6">
                   <div className="flex justify-end">
           <LanguageSwitcher/>
        </div>
         <div className="flex justify-center gap-4">
           <BackButton/>
          <Link to ='/Homepage' className="lg:text-sm md:text-sm bg-gold rounded lg:p-2 md:p-1 text-green-800 hover:text-black transition duration-500 font-bold mb-4">Повернутися на головну</Link>
         </div>
            <div className="bg-stone-900 box-shadow flex flex-col items-center py-6 relative">
<h1 className="text-3xl font-bold text-gold">Календарі та Фотоальбоми</h1>
            </div>
 <div className="p-6 max-w-7xl mx-auto">

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4 text-white">Календарі</h2>
        <CalendarList />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4 text-white">Фотоальбоми</h2>
      <AlbomsList/>
      </section>
    </div>
    <div className="flex text-center justify-center mt-10">
    <Link to ='/Homepage' className="bg-gold lg:py-2 md:py-1 lg:px-6 md:px-3 lg:text-lg md:text-sm text-green-800 hover:text-white rounded transition duration-500 font-bold w-1/3">Повернутися на головну</Link>
</div>
        </div>

  </div>
  );
};
export default Service;