import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const BackButton = () => {
    const navigate = useNavigate();
const { t} = useLanguage();
    return (
        <div className="flex text-center justify-center">
  <button  onClick = {() => navigate(-1)} className="lg:text-sm md:text-sm bg-gold text-black rounded lg:px-4 py-2 md:px-2 text-green-800 hover:text-milch transition duration-500 font-bold mb-4">
           
           {t("go")}
        </button>
   
        </div>
    );
};

export default BackButton;