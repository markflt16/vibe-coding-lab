// ===== 1. 找到页面上的两个元素 =====
const status = document.getElementById("status");
const list = document.getElementById("post-list");

// 接口地址：JSONPlaceholder 是练习用的假数据接口，不用注册、不用密钥
const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=10";
//const API_URL = "https://jsonplaceholder.typicode.com/posts?userId=9999";
// ===== 2. 加载文章 =====
async function loadPosts() {
  status.textContent = "加载中…";
  list.innerHTML = "";

  try {
    // 第 1 步：发请求。fetch = 去接口要数据；await = 等它回来再继续
    const response = await fetch(API_URL);

    // 【先当黑盒】response.ok：服务器正常返回是 true，否则抛错，交给 catch
    if (!response.ok) {
      throw new Error("服务器返回 " + response.status);
    }

    // 第 2 步：把返回的内容解析成数据
    // 【先当黑盒】response.json()：把服务器给的文字变回数组
    const posts = await response.json();

    // 第 3 步：空状态 —— 一条数据都没有
    if (posts.length === 0) {
      status.textContent = "没有文章可以显示。";
      return;
    }

    // 第 4 步：有数据，清掉提示，把标题画到列表里
    status.textContent = "";
    for (const post of posts) {
      const li = document.createElement("li");
      li.textContent = post.title;
      list.append(li);
    }
  } catch (error) {
    // 出错状态：网络断了、地址错了，都会跳到这里
    status.textContent = "加载失败：" + error.message;
  }
}

// ===== 3. 打开页面就开始加载 =====
loadPosts();