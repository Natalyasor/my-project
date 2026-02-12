import tariffs from "../data/tariffs";
import TariffCard from "../components/TariffCard";
import { Link } from "react-router-dom";
import BackButton from "../components/BackButton";
import LanguageSwitcher from "../components/LanguageSwitcher";
const Tarrifs = () => {
 
    return (
    <div className="container mx-auto px-4 py-4 min-h-screen">
         <div>
 <img src= "/myFon.svg" alt="Фонове зображення"className="w-full object-cover"/>
        </div>
   <div className="section1 bg-black mx-auto px-5 py-6">
    <div className="flex justify-end mb-4">
<LanguageSwitcher/>
    </div>
     
      <BackButton/>
  <div className="  bg-stone-800 box-shadow p-8 max-w-4xl mx-auto">
    
    <div className="flex justify-center mb-4">
 <h1 className="text-dunkel-pink lg:text-4xl md:text-xl font-serif">Тарифи</h1>
    </div>

     <div className="grid lg:grid-cols-1 md:grid-cols-3 gap-8">
{tariffs.map((plan,index) => (
    <TariffCard
    key={index}
    title={plan.title}
    price={plan.price}
    features={plan.features}
    />
))}
     </div>

      
    </div>
       <div className="flex text-center justify-center mt-10">
        <Link to ='/Homepage' className="bg-hell-pink lg:py-2 md:py-1 lg:px-6 md:px-3 lg:text-lg md:text-sm font-bold text-green hover:bg-dunkel-pink rounded transition duration-500 w-1/2">Повернутися на головну</Link>
    </div>
    </div>
    </div>
    );
};
export default Tarrifs;