import HabitItem from "./HabitItem";

function HabitList(props) {
  // 【先当黑盒】map：把 habits 里的每条数据，变成一条 HabitItem
  // key 是 React 用来区分条目的编号，Day 16 细讲
  return (
    <ul className="habit-list">
      {props.habits.map((habit) => (
        <HabitItem key={habit.id} habit={habit} />
      ))}
    </ul>
  );
}

export default HabitList;