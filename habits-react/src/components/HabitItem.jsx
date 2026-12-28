import { getStreak, todayKey } from "../habitUtils";
import Button from "./Button";
import Card from "./Card";

function HabitItem(props) {
  const habit = props.habit;
  const done = habit.records.includes(todayKey());

  return (
    <li>
      <Card className="flex items-center justify-between gap-item">
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="truncate text-body font-medium text-ink">
            {habit.name}
          </span>
          <span className="text-meta text-muted">
            连续 {getStreak(habit.records)} 天 · 累计 {habit.records.length} 次
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1">
           <Button
            variant={done ? "success" : "secondary"}
            pressed={done}
            onClick={() => props.onToggle(habit.id)}
          >
            {done ? "撤销今日" : "今日打卡"}
          </Button>
          <Button variant="danger" onClick={() => props.onDelete(habit.id)}>
            删除
          </Button>
        </div>
      </Card>
    </li>
  );
}

export default HabitItem;