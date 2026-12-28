import { Navbar } from "../components/Navbar";
import { Header } from "../components/Header";
import "./Error404.css";

export function Error404() {
  return (
    <>
      <Navbar
        title="404 Error"
        selectedPage="other"
      />
      <Header title="404 Error" />
      <title>404 - Page Not Found</title>

      <main>
        <p>Oops! The page you are looking for does not exist.</p>
        <p>Please check the URL or navigate back home.</p>
      </main>
    </>
  );
}