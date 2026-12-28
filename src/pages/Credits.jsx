import { Navbar } from "../components/Navbar";
import { Header } from "../components/Header";
import "./Credits.css";

export function Credits() {
  return (
    <>
      <Navbar
        title="Credits"
        seletedPage="Other"
      />
      <title>Credits - Blunder to Brilliant</title>

      <Header title="Credits"/>
      <main>
        Header Image - Image by <a href="https://pixabay.com/users/bru-no-1161770/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=4794265">Bruno</a> from <a href="https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=4794265">Pixabay</a>
      </main>
    </>
  );
}