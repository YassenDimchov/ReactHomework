import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ConfirmModal from "../components/ConfirmModal";

export default function PostDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isDeleted, setIsDeleted] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  useEffect(() => {
    let active = true;

    async function fetchPost() {
      try {
        setIsLoading(true);
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}`
        );

        if (!response.ok) {
          throw new Error("Problem while loading item details.");
        }

        const data = await response.json();
        if (active) {
          setPost(data);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Could not load details.");
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    fetchPost();

    return () => {
      active = false;
    };
  }, [id]);

  const onDeleteConfirmed = () => {
    setIsDeleteModalOpen(false);
    setIsDeleted(true);
    setTimeout(() => navigate("/posts"), 800);
  };

  return (
    <>
      <section className="card details-card">
        <div className="details-top">
          <Link to="/posts" className="ghost-button">
            Back
          </Link>
          <button
            type="button"
            className="danger-button"
            onClick={() => setIsDeleteModalOpen(true)}
          >
            Delete
          </button>
        </div>

        {isLoading ? <p>Loading details...</p> : null}
        {error ? <p className="error-text">{error}</p> : null}

        {!isLoading && !error && post ? (
          <>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
            <p className="subtitle">
              Post ID: {post.id} | User ID: {post.userId}
            </p>
          </>
        ) : null}

        {isDeleted ? (
          <p className="success-text">
            Item marked as deleted (demo). Redirecting to list...
          </p>
        ) : null}
      </section>

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        title="Delete item"
        message="Do you want to delete this item?"
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={onDeleteConfirmed}
        onCancel={() => setIsDeleteModalOpen(false)}
      />
    </>
  );
}
