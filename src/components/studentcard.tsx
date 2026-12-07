
type StudentCardProps = {
  name: string;
  course: string;
};

function StudentCard({ name, course }: StudentCardProps) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{course}</p>
    </div>
  );
}

export default StudentCard;
