function HabitItem(props) {
  const habit = props.habit;

  return (
    <li className="habit-item">
      <span>{habit.name}</span>
      {/* 【先当黑盒】三元表达式：done 为 true 显示前面那个词，否则显示后面那个 */}
      <span className={habit.done ? "status done" : "status todo"}>
        {habit.done ? "已完成" : "未完成"}
      </span>
    </li>
  );
}

export default HabitItem;