// ===== 1. 找到页面上的元素 =====
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");
const emptyTip = document.getElementById("empty-tip");

// ===== 2. 数据：从 localStorage 读出来，没有就是空数组 =====
let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// ===== 3. 按当前数据，把列表重新画一遍 =====
function render() {
  list.innerHTML = "";
  for (const todo of todos) {
    list.append(createTodo(todo));
  }
  emptyTip.hidden = todos.length > 0;
}

// ===== 4. 造一条待办 =====
function createTodo(todo) {
  const li = document.createElement("li");
  if (todo.done) li.classList.add("done");

  const span = document.createElement("span");
  span.className = "text";
  span.textContent = todo.text;

  const toggleBtn = document.createElement("button");
  toggleBtn.className = "toggle";
  toggleBtn.textContent = todo.done ? "撤销" : "完成";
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
  todos = todos.filter((item) => item !== todo);
  li.remove();
  emptyTip.hidden = todos.length > 0;
  saveTodos();
});

  li.append(span, toggleBtn, deleteBtn);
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
  todos.push({ text: text, done: false });
  saveTodos();
  render();
  input.value = "";
});

// ===== 6. 打开页面：画出已保存的待办 =====
render();