function Stats(props) {
  return (
    <section className="stats">
      <p>完成率 {props.rate}%</p>
      <p>当前最长连续 {props.bestStreak} 天</p>
    </section>
  );
}

export default Stats;