import "../styles/color-selector.css";

const COLORS = [
  { name: "Blue", value: "#3498db" },
  { name: "Red", value: "#e74c3c" },
  { name: "Green", value: "#2ecc71" },
  { name: "Purple", value: "#9b59b6" },
];

export default function ColorSelector({ onSelectColor }) {
  return (
    <div className="color-selector">
      {COLORS.map((color) => (
        <button
          key={color.value}
          className="color-button"
          style={{ backgroundColor: color.value }}
          onClick={() => onSelectColor(color.value)}
          aria-label={`Select ${color.name}`}
        />
      ))}
    </div>
  );
}
