function Card(props) {
  return (
    <div
      className={`rounded-card border border-line bg-surface p-section ${props.className || ""}`}
    >
      {props.children}
    </div>
  );
}

export default Card;