import { Link } from "react-router-dom";

const CalendarCard = ({data}) => {
    return(
        <div className="bg-white flex flex-col rounded shadow p-4">
      <img src={data.image} alt={data.title} className="w-full h-48 rounded" />
      <h3 className="text-lg font-bold mt-2 text-gold-rot-400">{data.title}</h3>
      <p className="text-black text-sm">{data.description}</p>
      <p className="text-gold font-semibold mt-2">{data.price} грн</p>
      <Link to={`/calendar/${data.id}`} className="mt-6 bg-gold text-black px-4 py-2 text-center rounded font-medium transition duration-500 hover:text-white">
        Детальніше
      </Link>
    </div>
    );
};
export default CalendarCard;