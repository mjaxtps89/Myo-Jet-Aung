import { motion } from "framer-motion";
import { Snowflake } from "lucide-react";

const MINI_FLAKES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 5.7 + (i % 4) * 2.1) % 100}%`,
  size: `${3 + (i % 3) * 1.5}px`,
  duration: `${4.5 + (i % 4) * 1.2}s`,
  delay: `-${(i * 0.9) % 5}s`,
  opacity: 0.3 + (i % 4) * 0.15,
}));

export default function LoadingScreen({ progress = 0 }) {
  return (
    <motion.div
      className="christmas-loader"
      role="status"
      aria-live="polite"
      aria-label="Loading Myo Jet Aung portfolio"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.55, ease: "easeInOut" } }}
    >
      <div className="christmas-loader-snow" aria-hidden="true">
        {MINI_FLAKES.map((flake) => (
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

      <motion.div
        className="christmas-loader-card"
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <div className="loader-ornament" aria-hidden="true">
          <span className="loader-ornament-cap" />
          <span className="loader-ornament-ring" />
          <div className="loader-ornament-ball">
            <Snowflake className="loader-snowflake-icon" />
          </div>
        </div>

        <p className="loader-greeting">Season&apos;s Greetings</p>
        <h2 className="loader-title">Myo Jet Aung</h2>
        <p className="loader-subtitle">Preparing the holiday portfolio…</p>

        <div className="loader-progress-track" aria-hidden="true">
          <div
            className="loader-progress-fill"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        </div>

        <span className="loader-percent">{Math.round(progress)}%</span>
      </motion.div>
    </motion.div>
  );
}
