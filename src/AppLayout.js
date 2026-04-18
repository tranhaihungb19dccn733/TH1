import { useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import NoMatch from "./pages/NoMatch";
import Posts from "./pages/Posts";
import PostLists from "./pages/PostList";
import Post from "./pages/Post";
import Login from "./pages/Login";
import Stats from "./pages/Stats";
import AddPost from "./pages/AddPost";
import ProtectedRoute from "./ProtectedRoute";

export default function AppLayout() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  function logOut() {
    setUser(null);
    navigate("/");
  }

  return (
    <>
      <nav style={{ margin: 10 }}>
        <Link to="/" style={{ padding: 5 }}>
          Home
        </Link>
        <Link to="/posts" style={{ padding: 5 }}>
          Posts
        </Link>
        <Link to="/about" style={{ padding: 5 }}>
          About
        </Link>
        <span> | </span>

        {!user && (
          <Link to="/login" style={{ padding: 5 }}>
            Login
          </Link>
        )}
        {user && (
          <Link to="/stats" style={{ padding: 5 }}>
            Stats
          </Link>
        )}
        {user && (
          <Link to="/posts/new" style={{ padding: 5 }}>
            Add Post
          </Link>
        )}
        {user && (
          <span onClick={logOut} style={{ padding: 5, cursor: "pointer" }}>
            Logout
          </span>
        )}
      </nav>

      {user && (
        <div style={{ margin: "10px 10px 0 10px" }}>
          Logged in as: <b>{user.name || user.username}</b>
        </div>
      )}

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/posts" element={<Posts />}>
          <Route index element={<PostLists />} />
          <Route
            path="new"
            element={
              <ProtectedRoute user={user}>
                <AddPost user={user} />
              </ProtectedRoute>
            }
          />
          <Route path=":slug" element={<Post />} />
        </Route>

        <Route path="/about" element={<About />} />

        <Route path="/login" element={<Login onLogin={setUser} />} />

        <Route
          path="/stats"
          element={
            <ProtectedRoute user={user}>
              <Stats user={user} />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NoMatch />} />
      </Routes>
    </>
  );
}
