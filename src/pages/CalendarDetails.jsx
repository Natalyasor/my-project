import { useParams } from "react-router-dom";
import kalendars from "../data/kalendars";
import {useState} from "react";
import UploadPhotos from "../components/UploadPhotos";
import {Link} from "react-router-dom";

const CalendarDetails = () => {
  const { id } = useParams();
  const calendar = kalendars.find((item) => item.id === parseInt(id));

    const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  
  

  

 
 
  
 

  if (!calendar) {
    return <div>Календар не знайдено</div>;
  }

  return (
    <div className="container mx-auto px-4 py-4 min-h-screen">
         <div>
 <img src= "/myFon.svg" alt="Фонове зображення"className="w-full object-cover"/>
        </div>
   <div className="section1 bg-gold mx-auto px-5 py-6">
  <div className="p-8 max-w-3xl mx-auto">
      <img src={calendar.image} alt={calendar.title} className="w-1/2 mb-4 rounded" />
      <h1 className="lg:text-2xl md:text-xl font-bold text-black">{calendar.title}</h1>
      <p className="text-white lg:text-xl md:text:sm mt-2">{calendar.description}</p>
      <p className="mt-2"><strong>Розмір:</strong> {calendar.size}</p>
      <p className="mt-2 lg:text-xl md:text-sm font-semibold">{calendar.price} грн</p>

     <form className="space-y-4 mt-2">
        <input
          type="text"
          placeholder="Ваше ім’я"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="email"
          placeholder="Email або номер"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
      
        
      <UploadPhotos/>
      
      </form>

      
    </div>
       <div className="flex text-center justify-center mt-10">
        <Link to ='/Service' className="bg-hell-pink lg:py-2 md:py-1 lg:px-6 md:px-3 lg:text-lg md:text-sm font-bold hover:bg-dunkel-pink rounded text-green transition-colors duration-300 ease-in-out w-1/2">Повернутися до послуг</Link>
    </div>
    </div>
    </div>
 
  
  );
};
export default CalendarDetails;