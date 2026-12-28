function Header(props) {
  return (
    <header className="mb-section">
      <h1 className="m-0 text-title font-bold text-ink">{props.title}</h1>
      <p className="mt-1 text-body text-muted">
        今天完成 {props.doneCount} / {props.total}
      </p>
    </header>
  );
}

export default Header;