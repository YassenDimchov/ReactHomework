import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="card">
      <h2>404</h2>
      <p>Страницата не съществува.</p>
      <Link className="ghost-button" to="/posts">
        Към списъка
      </Link>
    </section>
  );
}
