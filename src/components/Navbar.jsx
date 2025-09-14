import React from "react";
 import {useState} from "react"
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

const Navbar = () => {
    const [isOpen, setIsOpen] =useState(false);
    const toggleMenu = () => {
        setIsOpen(!isOpen)
    }
    const { t} = useLanguage();
    return (
        <nav className="bg-stone-900 box-shadow relative">
<div className="container mx-auto px-5 py-4 flex justify-between items-center">
   <div className="flex items-center gap-2">
    <img src ="/logo.svg" alt="logo" className="h-9"/>
   </div>
   <button
          className="text-gold md:hidden"
          onClick={toggleMenu}
        >
          {isOpen ? (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
        
<ul className={"hidden md:flex space-x-8 text-gold font-medium"}>
    <li><Link to='/About' className="text-gold hover:text-white transition duration-500">{t("about")}</Link></li>
     <li><Link to='/Service' className="text-gold hover:text-white transition duration-500">{t("service")}</Link></li>
      <li><Link to='/Contacts' className="text-gold hover:text-white transition duration-500">{t("contacts")}</Link></li>
       <li><Link to="/Tariffs" className="text-gold hover:text-white transition duration-500">{t("tariffs")}</Link></li>
   <LanguageSwitcher/>
</ul>
</div>
{isOpen && (
    <ul className="md:hidden absolute top-full left-0 w-1/3  bg-gray-950 text-gold px-4 py-4 flex flex-col gap-4 z-10">
  <li><a  href="#" className="text-gold hover:text-white transition duration-500">Про мене</a></li>
     <li><a  href="#" className="text-gold hover:text-white transition duration-500">Послуги</a></li>
      <li><a  href="#" className="text-gold hover:text-white transition duration-500">Контакти</a></li>
       <li><a  href="#" className="text-gold hover:text-white transition duration-500">Тарифи</a></li>
    </ul>
)

}
        </nav>
    );
};

export default Navbar;