/**
 * Decorative African-inspired ornamental band used between sections.
 * Pure SVG, themable via the `tone` prop.
 */
type Tone = "earth" | "green" | "gold" | "cream";

const TONE_TO_HSL: Record<Tone, string> = {
  earth: "hsl(var(--earth-primary))",
  green: "hsl(var(--nature-green))",
  gold: "hsl(var(--golden-earth))",
  cream: "hsl(var(--background))",
};

interface AfricanDividerProps {
  tone?: Tone;
  bg?: Tone | "transparent";
  flip?: boolean;
  className?: string;
}

const AfricanDivider = ({
  tone = "earth",
  bg = "transparent",
  flip = false,
  className = "",
}: AfricanDividerProps) => {
  const fill = TONE_TO_HSL[tone];
  const bgColor = bg === "transparent" ? "transparent" : TONE_TO_HSL[bg];

  return (
    <div
      aria-hidden
      className={`w-full overflow-hidden leading-none ${className}`}
      style={{ backgroundColor: bgColor, transform: flip ? "scaleY(-1)" : undefined }}
    >
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="block h-6 w-full sm:h-8"
      >
        <defs>
          <pattern id={`zk-tri-${tone}-${bg}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <polygon points="20,4 36,32 4,32" fill={fill} />
            <polygon points="20,18 28,30 12,30" fill={bg === "transparent" ? "hsl(var(--background))" : bgColor} />
            <circle cx="20" cy="34" r="2" fill={fill} />
          </pattern>
        </defs>
        <rect width="1200" height="40" fill={`url(#zk-tri-${tone}-${bg})`} />
      </svg>
    </div>
  );
};

export default AfricanDivider;