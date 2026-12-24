import { useState } from "react";
import Header from "./components/Header";
import HabitList from "./components/HabitList";

function App() {
  const [habits, setHabits] = useState([
    { id: 1, name: "喝 8 杯水", done: true },
    { id: 2, name: "散步 20 分钟", done: false },
    { id: 3, name: "读书 10 页", done: false },
  ]);

  // 输入框里正在打的字，也是一个状态
  const [newName, setNewName] = useState("");

  // 【先当黑盒】数出 done 为 true 的条数
  const doneCount = habits.filter((habit) => habit.done).length;

  function toggleHabit(id) {
    // 【先当黑盒】造一个新数组：被点的那一条 done 取反，其他不变
    setHabits(
      habits.map((habit) =>
        habit.id === id ? { ...habit, done: !habit.done } : habit
      )
    );
  }

  function addHabit(event) {
    event.preventDefault(); // 【先当黑盒】阻止表单提交时刷新整个页面
    const name = newName.trim(); // 去掉前后空格
    if (name === "") {
      return;
    }
    // 【先当黑盒】用当前时间（毫秒数）当新习惯的唯一编号
    const newHabit = { id: Date.now(), name: name, done: false };
    setHabits([...habits, newHabit]); // 【先当黑盒】造一个新数组，末尾加一条
    setNewName(""); // 添加完清空输入框
  }

  return (
    <div className="app">
      <Header title="习惯打卡" doneCount={doneCount} total={habits.length} />

      <form className="add-form" onSubmit={addHabit}>
        <input
          value={newName}
          onChange={(event) => setNewName(event.target.value)}
          placeholder="新习惯，比如：早睡"
        />
        <button type="submit">添加</button>
      </form>

      <HabitList habits={habits} onToggle={toggleHabit} />
    </div>
  );
}

export default App;