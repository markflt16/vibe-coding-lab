function HabitItem(props) {
  const habit = props.habit;

  return (
    <li className="habit-item">
      <span>{habit.name}</span>
      <button
        type="button"
        className={habit.done ? "status done" : "status todo"}
        onClick={() => props.onToggle(habit.id)}
      >
        {habit.done ? "已完成" : "未完成"}
      </button>
    </li>
  );
}

export default HabitItem;