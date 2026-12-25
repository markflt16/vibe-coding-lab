import { useEffect, useState } from "react";
import Header from "./components/Header";
import HabitList from "./components/HabitList";

// 第一次打开、或浏览器里存的数据读不出来时，用这 3 条
const defaultHabits = [
  { id: 1, name: "喝 8 杯水", done: true },
  { id: 2, name: "散步 20 分钟", done: false },
  { id: 3, name: "读书 10 页", done: false },
];

// 【先当黑盒】从浏览器里读上次的数据；读不到或内容不是合法 JSON，就用默认 3 条
function loadHabits() {
  try {
    const saved = JSON.parse(localStorage.getItem("habits"));
    if (Array.isArray(saved)) {
      return saved;
    }
  } catch (error) {
    // 存进去的内容坏了：忽略它，用默认数据
  }
  return defaultHabits;
}

function App() {
  const [habits, setHabits] = useState(loadHabits());

  const [newName, setNewName] = useState("");

  // 页面显示完后执行：只要 habits 变了，就把最新的列表存进浏览器
  useEffect(() => {
    try {
      // 【先当黑盒】localStorage 只能存文字，所以先用 JSON.stringify 转成文字
      localStorage.setItem("habits", JSON.stringify(habits));
    } catch (error) {
      // 浏览器不让存（无痕模式、空间满了）时，不影响页面继续用
    }
  }, [habits]);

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
