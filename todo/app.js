// 1. 用代码找到页面上的三个元素
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

// 2. 造一条待办：返回一个 <li> 元素
function createTodo(text) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.className = "text";
  span.textContent = text;

  const toggleBtn = document.createElement("button");
  toggleBtn.className = "toggle";
  toggleBtn.textContent = "完成";
  toggleBtn.addEventListener("click", () => {
    li.classList.toggle("done");
    toggleBtn.textContent = li.classList.contains("done") ? "撤销" : "完成";
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete";
  deleteBtn.textContent = "删除";
  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  li.append(span, toggleBtn, deleteBtn);
  return li;
}

// 3. 点“添加”按钮时执行
addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return;
  list.append(createTodo(text));
  input.value = "";
});

// 4. 先放一条示例待办
list.append(createTodo("今天先添加一条待办"));