import "./Header.css";

export function Header({ title }) {
  return (
    <section className="header">
      <h1>{title}</h1>
    </section>
  );
}