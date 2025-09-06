import React, { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Global Theme Switcher</h1>
      <ThemeToggle />
      <p>Current Theme: <b>{theme}</b></p>
    </div>
  );
}

export default App;
