export default function Stars({ count = 70 }: { count?: number }) {
  // deterministic pseudo-random so server and client match
  let seed = 1337;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const stars = Array.from({ length: count }, () => ({
    x: rnd() * 100,
    y: rnd() * 100,
    s: 1 + rnd() * 2,
    d: 3 + rnd() * 4,
    delay: rnd() * 5,
  }));
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {stars.map((st, i) => (
        <span
          key={i}
          className="star"
          style={{
            left: `${st.x}%`,
            top: `${st.y}%`,
            width: st.s,
            height: st.s,
            ["--d" as string]: `${st.d}s`,
            ["--delay" as string]: `${st.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
