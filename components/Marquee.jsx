const words = [
  "Design minded",
  "Developer at heart",
  "Always learning",
  "Built with purpose",
  "Details matter",
];

function Group({ hidden = false }) {
  return (
    <div className="marquee-group" aria-hidden={hidden ? "true" : undefined}>
      {words.map((word) => (
        <span className="marquee-item" key={`${word}-${hidden ? "b" : "a"}`}>
          {word}
          <i aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="strip" aria-label="Design and development principles">
      <div className="marquee">
        <Group />
        <Group hidden />
      </div>
    </div>
  );
}
