import React from "react";
import { useLanguage } from "../context/LanguageContext";

const Footer = () => {
  const { t} = useLanguage();
    return(
        <div className=" bg-black  mx-auto px-4 py-8">
  <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
 <div className="text-center md:text-right">
      <h3 className="text-milch text-lg font-bold">{t("contacts")}</h3>
      <p className="text-hell-green font-bold text-lg">+380676999827</p>
    </div>
    <div className="hidden md:block h-16 w-px bg-gray-300"></div>
    <div className="text-center md:text-left">
      <h3 className="text-milch text-lg font-bold">{t("ns")}</h3>
      <p className="text-hell-green font-bold text-lg">Photodesigner</p>
    </div>
  </div>
  <div className="mt-16 text-center">
    <h2 className="text-hell-pink text-3xl font-medium tracking-widest">THANK YOU</h2>
  </div>
</div>
    );
};
export default Footer;