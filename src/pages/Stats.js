export default function Stats({ user }) {
  return (
    <div style={{ padding: 20 }}>
      <h2>Stats View</h2>
      <p>Welcome, {user?.name || user?.username}.</p>
      <p>This route is protected.</p>
    </div>
  );
}
