function Header(props) {
  return (
    <header className="header">
      <h1>{props.title}</h1>
      <p>今天完成 {props.doneCount} / {props.total}</p>
    </header>
  );
}

export default Header;