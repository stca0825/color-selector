import "../styles/colorbox.css";

export default function ColorBox({ color, size = "normal" }) {
  return (
    <div className={`color-box-wrapper ${size}`}>
      <div className="color-box" style={{ backgroundColor: color }} />
      <p className="color-value">{color}</p>
    </div>
  );
}
