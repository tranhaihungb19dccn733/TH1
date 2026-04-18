import { Outlet } from "react-router-dom";

export default function Posts() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Blog Posts</h2>
      <Outlet />
    </div>
  );
}
