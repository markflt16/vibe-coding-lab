// 阅读说明：标了【先当黑盒】的句子，现在只要知道"它负责干什么"，不用会默写。

// ===== 1. 找到页面上的元素 =====
const input = document.getElementById("habit-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("habit-list");
const summary = document.getElementById("summary");
const emptyTip = document.getElementById("empty-tip");

// ===== 2. 数据 =====
// 每条习惯长这样：{ name: "每天读书 20 分钟", records: ["2027-01-02", ...] }
// 【先当黑盒】JSON.parse：把 localStorage 里的文字变回数组
let habits = JSON.parse(localStorage.getItem("habits")) || [];

function saveHabits() {
  // 【先当黑盒】JSON.stringify：把数组变成文字才能存
  localStorage.setItem("habits", JSON.stringify(habits));
}

// 今天的日期，格式 YYYY-MM-DD（本地时区）
function todayKey(date) {
  const d = date || new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  // 【先当黑盒】padStart：不足两位前面补 0，保证格式是 2027-01-02
  return y + "-" + m + "-" + day;
}

// 连续打卡天数：今天打了就从今天往前数；今天没打就从昨天往前数
// 【先当黑盒】日期减一天（setDate）和 includes 的写法先照抄
function getStreak(records) {
  const d = new Date();
  if (!records.includes(todayKey(d))) {
    d.setDate(d.getDate() - 1);
  }
  let streak = 0;
  while (records.includes(todayKey(d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

// ===== 3. 按数据重画页面 =====
function render() {
  list.innerHTML = ""; // 【先当黑盒】清空列表
  let doneToday = 0;
  let total = 0;

  for (const habit of habits) {
    if (habit.records.includes(todayKey())) doneToday++;
    total += habit.records.length;
    list.append(createHabitRow(habit));
  }

  summary.textContent = "今日已打卡 " + doneToday + " / " + habits.length + " 个习惯 · 累计打卡 " + total + " 次";
  emptyTip.hidden = habits.length > 0;
}

// ===== 4. 造一行习惯 =====
function createHabitRow(habit) {
  const li = document.createElement("li");
  const done = habit.records.includes(todayKey());
  if (done) li.classList.add("done");

  const info = document.createElement("div");
  info.className = "info";

  const name = document.createElement("span");
  name.className = "name";
  name.textContent = habit.name;

  const meta = document.createElement("span");
  meta.className = "meta";
  meta.textContent = "连续 " + getStreak(habit.records) + " 天 · 累计 " + habit.records.length + " 次";

  info.append(name, meta);

  const checkBtn = document.createElement("button");
  checkBtn.className = "check";
  checkBtn.textContent = done ? "撤销今日" : "今日打卡";
  checkBtn.addEventListener("click", () => {
    const today = todayKey();
    if (habit.records.includes(today)) {
      // 【先当黑盒】filter：把这个日期从 records 里筛掉
      habit.records = habit.records.filter((d) => d !== today);
    } else {
      habit.records.push(today);
    }
    saveHabits();
    render();
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete";
  deleteBtn.textContent = "删除";
  deleteBtn.addEventListener("click", () => {
    if (!confirm("确定删除这个习惯吗？")) return;
    habits = habits.filter((item) => item !== habit);
    saveHabits();
    render();
  });

  li.append(info, checkBtn, deleteBtn);
  return li;
}

// ===== 5. 点“添加习惯” =====
addBtn.addEventListener("click", () => {
  const name = input.value.trim();
  if (name === "") {
    alert("请先写下习惯名称");
    return;
  }
  if (name.length > 20) {
    alert("习惯名称最多 20 个字");
    return;
  }
  habits.push({ name: name, records: [] });
  saveHabits();
  render();
  input.value = "";
});

// ===== 6. 打开页面：画出已保存的习惯 =====
render();
