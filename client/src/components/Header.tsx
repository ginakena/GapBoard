interface Props {
  onShare: () => void;
}

export default function Header({ onShare }: Props) {
  return (
    <header>
      <div className="wrap nav">
        <div className="logo"><i>◎</i>GapBoard</div>
        <nav className="links">
          <a href="#browse">Browse gaps</a>
          <a href="#how">How it works</a>
          <a href="#types">Gap types</a>
          <a href="#audience">Who it’s for</a>
          <a href="#faq">FAQ</a>
        </nav>
        <button className="btn" onClick={onShare}>Share a gap</button>
      </div>
    </header>
  );
}
