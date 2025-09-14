import kalendars from '../data/kalendars';
import CalendarCard from './CalendarCard'

const CalendarList = () => {
  return (
    <div className="grid md:grid-cols-1 lg:grid-cols-4 gap-6">
      {kalendars.map(item => (
        <CalendarCard key={item.id} data={item} />
      ))}
    </div>
  );
};
export default CalendarList;