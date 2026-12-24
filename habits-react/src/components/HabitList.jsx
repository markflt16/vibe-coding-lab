import HabitItem from "./HabitItem";

function HabitList(props) {
  return (
    <ul className="habit-list">
      {props.habits.map((habit) => (
        <HabitItem key={habit.id} habit={habit} onToggle={props.onToggle} />
      ))}
    </ul>
  );
}

export default HabitList;