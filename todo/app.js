// 阅读说明：标了【先当黑盒】的句子，现在只要知道"它负责干什么"，不用会默写。

// ===== 1. 找到页面上的元素 =====
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");
const emptyTip = document.getElementById("empty-tip");
const dueDateInput = document.getElementById("due-date");
const prioritySelect = document.getElementById("priority");

// ===== 2. 数据：从 localStorage 读出来，没有就是空数组 =====
// 【先当黑盒】JSON.parse：把储物柜里的文字变回数组
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// ===== 2.5 旧数据兼容：老数据没有 dueDate / priority，补上默认值 =====
// 【先当黑盒】map：把数组里每一条加工成新样子，得到一个新数组
todos = todos.map((item) => ({
  text: item.text,
  done: item.done,
  dueDate: item.dueDate || "",
  priority: item.priority || "中"
}));

function saveTodos() {
  // 【先当黑盒】JSON.stringify：把数组变成文字，才能放进浏览器储物柜
  localStorage.setItem("todos", JSON.stringify(todos));
}

// 把补齐后的结构存一次，旧数据就升级了
saveTodos();

// ===== 3. 按当前数据，把列表重新画一遍 =====
function render() {
  list.innerHTML = ""; // 【先当黑盒】固定写法：把列表里的内容清空
  for (const todo of todos) {
    list.append(createTodo(todo));
  }
  emptyTip.hidden = todos.length > 0;
}

// ===== 4. 造一条待办 =====
function createTodo(todo) {
  // 【先当黑盒】createElement：造一个新的 <li> 元素（append 之后才会出现在页面上）
  const li = document.createElement("li");
  if (todo.done) li.classList.add("done");

  // 左边变成一个"内容块"：上面是标题，下面是截止日期和优先级
  const content = document.createElement("div");
  content.className = "content";

  const span = document.createElement("span");
  span.className = "text";
  span.textContent = todo.text;

  const meta = document.createElement("span");
  meta.className = "meta";
  meta.textContent = "截止：" + (todo.dueDate || "未设置") + " · 优先级：" + todo.priority;

  content.append(span, meta);

  const toggleBtn = document.createElement("button");
  toggleBtn.className = "toggle";
  toggleBtn.textContent = todo.done ? "撤销" : "完成"; // 【先当黑盒】? : 是 if...else 的简写
  // 【先当黑盒】箭头函数 () => { ... }：先理解成"点击时才执行的这一段代码"
  toggleBtn.addEventListener("click", () => {
    todo.done = !todo.done;
    li.classList.toggle("done");
    toggleBtn.textContent = todo.done ? "撤销" : "完成";
    saveTodos();
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete";
  deleteBtn.textContent = "删除";
  deleteBtn.addEventListener("click", () => {
    if (!confirm("确定删除这条待办吗？")) return;
    // 【先当黑盒】filter：把这一条从数组里筛掉，留下其余的
    todos = todos.filter((item) => item !== todo);
    li.remove();
    emptyTip.hidden = todos.length > 0;
    saveTodos();
  });

  li.append(content, toggleBtn, deleteBtn);
  return li;
}

// ===== 5. 点“添加”按钮 =====
addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") {
    alert("请先写下要做的事");
    return;
  }
  if (text.length > 50) {
    alert("一条待办最多 50 个字");
    return;
  }
  todos.push({
    text: text,
    done: false,
    dueDate: dueDateInput.value,
    priority: prioritySelect.value
  });
  saveTodos();
  render();
  input.value = "";
});

// ===== 6. 打开页面：画出已保存的待办 =====
render();