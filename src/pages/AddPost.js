import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BACKEND_URL } from "../config";

export default function AddPost({ user }) {
  const [post, setPost] = useState({
    title: "",
    description: "",
    content: "",
    author: user?.name || user?.username || "",
  });

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    await fetch(`${BACKEND_URL}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(post),
    });

    navigate("/posts");
  }

  return (
    <form onSubmit={handleSubmit} style={{ padding: 20 }}>
      <input
        placeholder="Title"
        value={post.title}
        onChange={(e) => setPost({ ...post, title: e.target.value })}
      />
      <br />
      <br />
      <input
        placeholder="Description"
        value={post.description}
        onChange={(e) => setPost({ ...post, description: e.target.value })}
      />
      <br />
      <br />
      <textarea
        placeholder="Content"
        value={post.content}
        onChange={(e) => setPost({ ...post, content: e.target.value })}
      />
      <br />
      <br />
      <button type="submit">Add Post</button>
    </form>
  );
}
