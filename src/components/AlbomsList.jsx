import alboms from '../data/alboms';
import AlbomsCard from './AlbomsCard'

const AlbomsList = () => {
  return (
    <div className="grid md:grid-cols-1 lg:grid-cols-4 gap-6">
      {alboms.map(item => (
        <AlbomsCard key={item.id} data={item} />
      ))}
    </div>
  );
};
export default AlbomsList;