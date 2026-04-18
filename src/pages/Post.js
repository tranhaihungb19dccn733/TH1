import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { BACKEND_URL } from "../config";

export default function Post() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    async function fetchPost() {
      const response = await fetch(`${BACKEND_URL}/posts/${slug}`);
      const data = await response.json();
      setPost(data);
    }
    fetchPost();
  }, [slug]);

  if (!post) return <p>Loading...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h3>{post.title}</h3>
      <p>{post.description}</p>
      <p>{post.content}</p>
      <p>Author: {post.author}</p>
    </div>
  );
}
