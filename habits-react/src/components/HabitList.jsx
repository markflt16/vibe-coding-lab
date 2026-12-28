import HabitItem from "./HabitItem";

function HabitList(props) {
  return (
    <ul className="m-0 flex list-none flex-col gap-item p-0">
      {props.habits.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          onToggle={props.onToggle}
          onDelete={props.onDelete}
        />
      ))}
    </ul>
  );
}

export default HabitList;