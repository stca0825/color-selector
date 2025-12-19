import { useState } from "react";
import ColorSelector from "./components/color-selector";
import ColorBox from "./components/colorbox";
import "./app.css";
function generateRandomColor() {
  return (
    "#" +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0")
  );
}

export default function App() {
  const [primaryColor, setPrimaryColor] = useState("#3498db");
  const [secondaryColor, setSecondaryColor] = useState("#2ecc71");

  function handleRandomColors() {
    setPrimaryColor(generateRandomColor());
    setSecondaryColor(generateRandomColor());
  }

  return (
    <div className="app-container">
      <h1 className="app-title">Choose a color!</h1>

      <ColorSelector onSelectColor={setPrimaryColor} />

      <button className="random-button" onClick={handleRandomColors}>
        Random Colors
      </button>

      <ColorBox color={primaryColor} />

      <ColorBox color={secondaryColor} size="large" />
    </div>
  );
}
