import React from "react";
import {Link} from "react-router-dom"

const About = () => {
    return (
        <div className="container mx-auto px-4 py-4 min-h-screen">
 <div>
 <img src= "/myFon.svg" alt="Фонове зображення"className="w-full object-cover"/>
        </div>
         <div className="section1 bg-black mx-auto px-5 py-6 ">
<div className="bg-stone-900 box-shadow flex flex-col items-center py-6 relative">
<h1 className="text-hell-pink lg:text-3xl md:xl font-serif">Sorokolit Natalia</h1>
<div className="w-1/4 h-px bg-white"></div>
<h2 className="text-milch lg:text-2xl md:lg font-serif mt-10">PhotoDesigner/<span className="text-hell-green text-2xl font-serif">Full Stack Developer</span></h2>
<h3 className="text-milch lg:text-xl md:sm font-serif">Contact: +380676999827</h3>
 <a href="mailto:natalyasor110983@gmail.com" className="text-hell-green lg:text-xl md:sm font-serif">natalyasor110983@gmail.com</a>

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
export default About;