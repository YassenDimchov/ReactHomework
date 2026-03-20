import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchPosts() {
      try {
        setIsLoading(true);
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=20"
        );

        if (!response.ok) {
          throw new Error("A problem occurred while loading the list.");
        }

        const data = await response.json();
        if (active) {
          setPosts(data);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Could not load the list.");
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    fetchPosts();

    return () => {
      active = false;
    };
  }, []);

  return (
    <section>
      <h2>Posts list (public API)</h2>
      <p className="subtitle">Clicking an item opens a dedicated details page.</p>

      {isLoading ? <p>Loading...</p> : null}
      {error ? <p className="error-text">{error}</p> : null}

      {!isLoading && !error ? (
        <ul className="card list">
          {posts.map((post) => (
            <li key={post.id}>
              <Link to={`/posts/${post.id}`} className="list-link">
                <strong>{post.title}</strong>
                <span>{post.body.slice(0, 70)}...</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
