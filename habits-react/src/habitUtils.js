// 今天的日期，格式 YYYY-MM-DD（本地时区）
export function todayKey(date) {
  const d = date || new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  // 【先当黑盒】padStart：不足两位前面补 0
  return y + "-" + m + "-" + day;
}

// 连续打卡天数：今天打了就从今天往前数；今天没打就从昨天往前数
// 【先当黑盒】setDate 把日期往前挪一天，includes 判断日期在不在数组里
export function getStreak(records) {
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

// 所有习惯里当前最长的连续天数
// 【先当黑盒】for...of 遍历每一个习惯
export function getBestStreak(habits) {
  let best = 0;
  for (const habit of habits) {
    const streak = getStreak(habit.records);
    if (streak > best) {
      best = streak;
    }
  }
  return best;
}