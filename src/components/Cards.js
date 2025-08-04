import './Cards.css';
import Card from './Card';

function Cards(props) {
  let courses = props.courses;
  let category = props.category;
  if (!courses) {
    return <p>Loading courses...</p>; // Show loading state
  }


  const getCourse = () => {
  if (category === 'All') {
    return Object.values(courses || {}).flat();
  } else {
    const normalizedCategory = category.trim().toLowerCase();
    const matchingKey = Object.keys(courses || {}).find(
      key => key.toLowerCase() === normalizedCategory
    );
    return (matchingKey && courses[matchingKey]) ? courses[matchingKey] : [];
  }
};

  const allCourses = getCourse();
  console.log(props.courses);

  return (
    <div className="cards">
      {allCourses.map((course) => (
        <Card key={course.id} course={course} />
      ))}
    </div>
  );
}

export default Cards;
