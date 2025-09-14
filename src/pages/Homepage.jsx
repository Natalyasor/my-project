import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLanguage } from "../context/LanguageContext";

const HomePage = () => {
      const { t} = useLanguage();
    return (
     <>
      <div className='container mx-auto px-4 py-4 min-h-screen'>
        <div>
 <img src= "/myFon.svg" alt="Фонове зображення"className="w-full object-cover"/>
        </div>
     <Navbar/>
     
     <div className="section1 bg-black mx-auto px-5 py-6">
<div className="container mx-auto px-4 py-8 flex justify-center items-start gap-2">
 <div className="w-1/3">
<img src="/kalendar.svg" alt="Календар" className="w-full object-contain py-40 hidden md:block"/>
     </div>
     <div className="flex flex-col items-center w-1/3">
<img src= "/foto.svg" alt="Фото" className="w-96 h-auto  mb-4"/>
<button className="bg-gold text-black  hover:text-white px-6 rounded  py-2 font-bold transition duration-500">
{t("portfolio")}
</button>
     </div>
     <div className="w-1/3">
<img src="/kalendar.svg" alt="Календар" className="w-full object-contain py-20 hidden md:block"/>
     </div>
</div>
     </div>
 <div className="w-full h-[15px] bg-green-700"></div>
<div className="section2 bg-black mx-auto px-5 py-6">
<div className="max-w-6x1 mx-auto px-4 py-8">
    <div className="flex flex-col text-center mx-auto">
      <h1 className="lg:text-4xl md:text-2xl font-bold text-center mb-6 text-green-500">{t("about_me")}<span className="lg:text-3xl md:text-xl font-bold text-center mb-8 text-white"> {t("and_my_work")}</span>
      </h1>
      <h2 className="lg:text-2xl md:text-lx font-semibold text-center text-green-100">{t("restoration")}
      </h2>
      <span className="lg:text-2xl md:text-lx font-semibold text-center text-green-600">{t("this_is")}</span>
    </div>
          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-20 mt-20">
<div className="flex flex-col mx-0 gap-4">
     <h1 className="text-gold-rot  font-semibold lg:text-xl md:text-sm">{t("photo_retouching")}</h1>
     <img src="retush-foto.svg" alt="Ретуш фотографії" className="w-40"/>
     <h2 className="text-gold font-bold lg:text-lg md:text-sm">
{t("we_always")}</h2>
<button className="bg-gold lg:py-2 md:py-0 lg:px-6 md:px3 lg:text-lg md:text:sm rounded transition duration-500 hover:text-white">{t("view")}</button>
</div>
<div className="flex flex-col mx-0 gap-4">
     <h1 className="text-gold-rot  font-semibold lg:text-xl md:text-sm">{t("photo_restoration")}</h1>
     <img src="restavracia.foto.svg" alt="Реставрація фотографії" className="w-60 "/>
     <h2 className="text-gold font-bold lg:text-lg md:text-sm">
{t("im_sure")} </h2>
<button className="bg-gold lg:py-2 md:py-0 lg:px-6 md:px3 lg:text-lg md:text:sm rounded transition duration-500 hover:text-white">{t("view")}</button>
</div>
<div className="flex flex-col mx-0 gap-4">
     <h1 className="text-gold-rot  font-semibold lg:text-xl md:text-sm">{t("development_photocalendar")}</h1>
     <img src="image-kalendar.svg" alt="Картинка календар" className="w-60 "/>
     <h2 className="text-gold font-bold lg:text-lg md:text-sm">{t("my_calendar")}
 </h2>
<button className="bg-gold lg:py-2 md:py-0 lg:px-6 md:px3 lg:text-lg md:text:sm rounded transition duration-500 hover:text-white">{t("view")}</button>
</div>
<div className="flex flex-col mx-0 gap-4">
     <h1 className="text-gold-rot font-semibold lg:text-xl md:text-sm">{t("development")}</h1>
     <img src="image-fotoalbom.svg" alt="Картинка альбом" className="w-50 "/>
     <h2 className="text-gold font-bold lg:text-lg md:text-sm">
{t("my_photoalbums")} </h2>
<button className="bg-gold lg:py-2 md:py-0 lg:px-6 md:px3 lg:text-lg md:text:sm rounded transition duration-500 hover:text-white">{t("view")}</button>
</div>
          </div>
</div>
</div>
 <div className="w-full h-[15px] bg-green-700"></div>
 
<Footer/>
 
       <div>
 <img src= "/myFon.svg" alt="Фонове зображення"className="w-full object-cover"/>
        </div>
      </div>
    </>
    );
};

export default HomePage;
