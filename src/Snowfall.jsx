const FLAKES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 3.7 + (i % 5) * 1.9) % 100}%`,
  size: `${3 + (i % 4) * 1.5}px`,
  duration: `${8 + (i % 6) * 2.2}s`,
  delay: `-${(i * 1.3) % 12}s`,
  opacity: 0.35 + (i % 4) * 0.14,
}));

export default function Snowfall() {
  return (
    <div className="christmas-snow" aria-hidden="true">
      {FLAKES.map((flake) => (
        <span
          key={flake.id}
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        />
      ))}
    </div>
  );
}
