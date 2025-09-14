import { Link } from "react-router-dom";

const TariffCard = ({title,price,features}) => {
    return (
          <div className="bg-white rounded flex flex-col shadow p-4">
   <h2 className="text-gold lg:text-xl md:text-sm font-bold">{title}</h2>
   <p className="text-green-800 lg:text-md md:text-sm font-bold">{price}</p>
    <ul  className="text-green-500 lg:text-md md:text-sm font-medium mt-4">
        {features.map((feature,index) => (
            <li key={index}>{feature}</li>
        ))}
    </ul>
    </div>
    );
};
export default TariffCard;