const BUBBLE_BG = "/scenes/oneDialogeBackground.png";

/** Torn grunge backdrop used under dialogue lines, choices, and continue. */
export function TornBubble({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-9 -inset-y-2 bg-center opacity-90"
        style={{
          backgroundImage: `url('${BUBBLE_BG}')`,
          backgroundSize: "100% 100%",
          transform: "scaleX(-1)",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
