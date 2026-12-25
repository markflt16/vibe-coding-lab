import { getStreak, todayKey } from "../habitUtils";

function HabitItem(props) {
  const habit = props.habit;
  const done = habit.records.includes(todayKey());

  return (
    <li className="habit-item">
      <div className="habit-info">
        <span>{habit.name}</span>
        <span className="habit-meta">
          连续 {getStreak(habit.records)} 天 · 累计 {habit.records.length} 次
        </span>
      </div>

      <div className="habit-actions">
        <button
          type="button"
          className={done ? "status done" : "status todo"}
          onClick={() => props.onToggle(habit.id)}
        >
          {done ? "已完成" : "未完成"}
        </button>
        <button
          type="button"
          className="delete-btn"
          onClick={() => props.onDelete(habit.id)}
        >
          删除
        </button>
      </div>
    </li>
  );
}

export default HabitItem;