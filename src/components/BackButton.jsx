import { useNavigate } from "react-router-dom";

const BackButton = () => {
    const navigate = useNavigate();

    return (
        <div className="flex text-center justify-center">
  <button  onClick = {() => navigate(-1)} className="lg:text-sm md:text-sm bg-gold rounded lg:p-2 md:p-1 text-green-800 hover:text-black transition duration-500 font-bold mb-4">
           
            Повернутися назад
        </button>
   
        </div>
    );
};

export default BackButton;