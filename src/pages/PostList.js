import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BACKEND_URL } from "../config";

export default function PostLists() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch(`${BACKEND_URL}/posts`);
        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }

        const data = await response.json();
        setPosts(data);
      } catch (err) {
        setError(err.message || "Error fetching posts");
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id} style={{ marginBottom: 12 }}>
          <Link to={`/posts/${post.slug}`}>
            <h3 style={{ marginBottom: 4 }}>{post.title}</h3>
          </Link>
          <div>{post.description}</div>
          <small>Author: {post.author}</small>
        </li>
      ))}
    </ul>
  );
}
