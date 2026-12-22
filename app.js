// 每日学习分钟计算器
const dailyMinutes = [70, 70, 70, 70, 70, 70, 70]; // 改成你自己一周 7 天的分钟数
const goalPerDay = 60;

// 把数组里所有数加起来（参考第 9 题）
function sum(list) {
  let total = 0;
  for (const m of list) {
    total += m;// 在这里把 m 累加进 total
  }
  return total;
}

const total = sum(dailyMinutes);
const average = total / dailyMinutes.length;

console.log("本周总学习时间：" + total + " 分钟");
console.log("日均学习时间：" + average + " 分钟");

const weeklyGoal = goalPerDay * 7;
if (total >= weeklyGoal) {
  console.log("本周达标");
} else {
  console.log("还差 " + (weeklyGoal - total) + " 分钟");
}