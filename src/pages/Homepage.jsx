import { Navbar } from "../components/Navbar";
import { Header } from "../components/Header";
import "./Homepage.css";

export function Homepage() {
  return (
    <>
      <Navbar
        title="Blunder to Brilliant"
        selectedPage="home"
      />
      <title>Blunder to Brilliant</title>

      <Header title="Home" />
      <main>
        <p>Welcome to Blunder to Brilliant!</p>
        <p>This website showcases why I like chess so much and some of my old games.</p>
        <p>Feel free to explore and enjoy!</p>
      </main>
    </>
  );
}