import { Link } from "react-router-dom";


const AlbomsCard = ({data}) => {
    return(
        <div className="bg-white rounded flex flex-col shadow p-4">
      <img src={data.image} alt={data.title} className="w-full h-48 rounded" />
      <h3 className="text-lg font-bold mt-2 text-gold-rot-400">{data.title}</h3>
      <p className="text-black text-sm">{data.description}</p>
      <p className="text-gold font-semibold mt-2">{data.price} грн</p>
      <Link to ={`/albom/${data.id}`} className="mt-3 bg-gold text-black px-4 py-2 rounded text-center font-medium transition duration-500 hover:text-milch">
        Детальніше
      </Link>
    </div>
    );
};
export default AlbomsCard;