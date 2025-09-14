export default function MainLayout({ children }) {
  return (
    <div style={{ padding: 20 }}>
      <header><h1>My Portfolio</h1></header>
      <main>{children}</main>
    </div>
  );
}
