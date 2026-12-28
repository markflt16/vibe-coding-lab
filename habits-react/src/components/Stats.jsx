import Card from "./Card";

function Stats(props) {
  return (
    <Card className="mb-section flex flex-wrap items-center gap-x-4 gap-y-1">
      <p className="m-0 text-body text-ink">完成率 {props.rate}%</p>
      <p className="m-0 text-body text-muted">当前最长连续 {props.bestStreak} 天</p>
    </Card>
  );
}

export default Stats;