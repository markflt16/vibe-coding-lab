import Header from "./components/Header";
import HabitList from "./components/HabitList";

function App() {
  // 先写死 3 条数据，今天不做“新增”和“点击”，明天才学
  const habits = [
    { id: 1, name: "喝 8 杯水", done: true },
    { id: 2, name: "散步 20 分钟", done: false },
    { id: 3, name: "读书 10 页", done: false },
  ];

  // 【先当黑盒】数一数有几条 done 是 true
  const doneCount = habits.filter((habit) => habit.done).length;

  return (
    <div className="app">
      <Header title="习惯打卡" doneCount={doneCount} total={habits.length} />
      <HabitList habits={habits} />
    </div>
  );
}

export default App;