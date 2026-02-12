import React from "react";
import {Link} from "react-router-dom";
import CalendarList
 from "../components/CalendarList";
import AlbomsList from "../components/AlbomsList";
import BackButton from "../components/BackButton";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useLanguage } from "../context/LanguageContext";
import { motion } from "framer-motion";
const Service = () =>{
      const { t} = useLanguage();
  return (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
    >

   
  <div className="container mx-auto px-4 py-4 min-h-screen">
<div>
 <img src= "/myFon.svg" alt="Фонове зображення"className="w-full object-cover"/>
        </div>
        <div className="section1 bg-black mx-auto px-5 py-6">
                   <div className="flex justify-end mb-4">
           <LanguageSwitcher/>
        </div>
         <div className="flex justify-center gap-4">
           <BackButton/>
          <Link to ='/Homepage' className="lg:text-sm md:text-sm bg-gold rounded lg:px-4 py-1 md:p-2  text-black hover:text-milch transition duration-500 font-bold mb-4">{t("back_to")}</Link>
         </div>
            <div className="bg-stone-900 box-shadow flex flex-col items-center py-6 relative">
<h1 className="text-3xl font-bold text-hell-green">{t("photo")}</h1>
            </div>
 <div className="p-6 max-w-7xl mx-auto">

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4 text-milch">{t("calendars")}</h2>
        <CalendarList />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4 text-milch">{t("albums")}</h2>
      <AlbomsList/>
      </section>
    </div>
    <div className="flex text-center justify-center mt-10">
    <Link to ='/Homepage' className="bg-gold lg:py-2 md:py-1 lg:px-6 md:px-3 lg:text-lg md:text-sm text-green-800 hover:text-milch rounded transition duration-500 font-bold w-1/3">{t("back_to")}</Link>
</div>
        </div>

  </div>
   </motion.div>
  );
};
export default Service;