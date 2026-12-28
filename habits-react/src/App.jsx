import { useEffect, useState } from "react";
import Header from "./components/Header";
import HabitList from "./components/HabitList";
import Stats from "./components/Stats";
import Button from "./components/Button";
import { todayKey, getBestStreak } from "./habitUtils";

// 第一次打开、或浏览器里存的数据读不出来时，用这 3 条
const defaultHabits = [
  { id: 1, name: "喝 8 杯水", records: [todayKey()] },
  { id: 2, name: "散步 20 分钟", records: [] },
  { id: 3, name: "读书 10 页", records: [] },
];

// 【先当黑盒】旧数据只有 done、没有 records，这里把它转成打卡日期数组
function normalizeHabit(habit, index) {
  let records = habit.records;
  if (!Array.isArray(records)) {
    records = habit.done ? [todayKey()] : [];
  }
  return {
    id: habit.id || Date.now() + index,
    name: habit.name,
    records: records,
  };
}

// 【先当黑盒】从浏览器里读上次的数据；读不到或内容不是合法 JSON，就用默认 3 条
function loadHabits() {
  try {
    const saved = JSON.parse(localStorage.getItem("habits"));
    if (Array.isArray(saved)) {
      return saved.map(normalizeHabit);
    }
  } catch (error) {
    // 存进去的内容坏了：忽略它，用默认数据
  }
  return defaultHabits;
}

function App() {
  const [habits, setHabits] = useState(loadHabits());
  const [newName, setNewName] = useState("");
  const [filter, setFilter] = useState("all");

  // 页面显示完后执行：只要 habits 变了，就把最新的列表存进浏览器
  useEffect(() => {
    try {
      // 【先当黑盒】localStorage 只能存文字，所以先用 JSON.stringify 转成文字
      localStorage.setItem("habits", JSON.stringify(habits));
    } catch (error) {
      // 浏览器不让存（无痕模式、空间满了）时，不影响页面继续用
    }
  }, [habits]);

  // 下面这些都是“派生状态”：每次根据 habits 现算，不另外存
  const today = todayKey();
  const doneToday = habits.filter((habit) => habit.records.includes(today)).length;
  // 【先当黑盒】算百分比并四舍五入；除以 0 时直接给 0
  const rate = habits.length === 0 ? 0 : Math.round((doneToday / habits.length) * 100);
  const bestStreak = getBestStreak(habits);

  // 筛选也只决定“显示哪些”，不改变原数据
  const visibleHabits = habits.filter((habit) => {
    const done = habit.records.includes(today);
    if (filter === "done") {
      return done;
    }
    if (filter === "todo") {
      return !done;
    }
    return true;
  });

  function toggleHabit(id) {
    setHabits(
      habits.map((habit) => {
        if (habit.id !== id) {
          return habit;
        }
        const doneToday = habit.records.includes(today);
        return {
          ...habit,
          records: doneToday
            ? habit.records.filter((date) => date !== today)
            : [...habit.records, today],
        };
      })
    );
  }

  function deleteHabit(id) {
    if (!window.confirm("确定删除这个习惯吗？")) {
      return;
    }
    setHabits(habits.filter((habit) => habit.id !== id));
  }

  function addHabit(event) {
    event.preventDefault(); // 【先当黑盒】阻止表单提交时刷新整个页面
    const name = newName.trim(); // 去掉前后空格
    if (name === "") {
      return;
    }
    const newHabit = { id: Date.now(), name: name, records: [] };
    setHabits([...habits, newHabit]); // 【先当黑盒】造一个新数组，末尾加一条
    setNewName(""); // 添加完清空输入框
  }

  return (
    <div className="mx-auto w-full max-w-[560px] px-page py-page">
      <Header title="习惯打卡" doneCount={doneToday} total={habits.length} />
      <Stats rate={rate} bestStreak={bestStreak} />

      <form className="mb-section flex gap-item" onSubmit={addHabit}>
        <input
          value={newName}
          onChange={(event) => setNewName(event.target.value)}
          placeholder="新习惯，比如：早睡"
          aria-label="新习惯名称"
          className="min-w-0 flex-1 rounded-control border border-line bg-surface px-3 py-2 text-body text-ink outline-none placeholder:text-muted focus-visible:ring-2 focus-visible:ring-brand"
        />
        <Button type="submit">添加</Button>
      </form>

      <div className="mb-section flex gap-item">
        <Button
          variant={filter === "all" ? "primary" : "secondary"}
          pressed={filter === "all"}
          onClick={() => setFilter("all")}
        >
          全部
        </Button>
        <Button
          variant={filter === "done" ? "primary" : "secondary"}
          pressed={filter === "done"}
          onClick={() => setFilter("done")}
        >
          已完成
        </Button>
        <Button
          variant={filter === "todo" ? "primary" : "secondary"}
          pressed={filter === "todo"}
          onClick={() => setFilter("todo")}
        >
          未完成
        </Button>
      </div>

      <HabitList
        habits={visibleHabits}
        onToggle={toggleHabit}
        onDelete={deleteHabit}
      />
    </div>
  );
}

export default App;