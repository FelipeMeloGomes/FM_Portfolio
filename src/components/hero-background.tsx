type Square = {
  col: number;
  row: number;
  delay: string;
  duration: string;
  size?: number;
};

const GRID = 72;

const SQUARES: Square[] = [
  { col: 1, row: 1, delay: "0s", duration: "7s" },
  { col: 4, row: 0, delay: "1.8s", duration: "8s" },
  { col: 7, row: 2, delay: "0.9s", duration: "6.5s" },
  { col: 10, row: 1, delay: "3.2s", duration: "7.5s" },
  { col: 13, row: 0, delay: "2.4s", duration: "8.5s" },
  { col: 16, row: 2, delay: "1.1s", duration: "7s" },
  { col: 3, row: 3, delay: "4.1s", duration: "9s" },
  { col: 6, row: 4, delay: "2.9s", duration: "7.2s" },
  { col: 9, row: 3, delay: "5s", duration: "8s" },
  { col: 12, row: 4, delay: "0.4s", duration: "6.8s" },
  { col: 15, row: 3, delay: "3.8s", duration: "9.2s" },
  { col: 18, row: 1, delay: "5.6s", duration: "7.8s" },
  { col: 2, row: 5, delay: "6.2s", duration: "8.4s" },
  { col: 8, row: 5, delay: "1.5s", duration: "7.6s" },
  { col: 14, row: 5, delay: "4.7s", duration: "8.8s" },
];

export function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_0%,transparent_88%)]"
    >
      <div className="absolute inset-0 opacity-[0.55] [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:72px_72px]" />
      {SQUARES.map((square, index) => (
        <span
          key={index}
          className="hero-square"
          style={{
            left: square.col * GRID,
            top: square.row * GRID,
            width: GRID,
            height: GRID,
            ["--sq-delay" as string]: square.delay,
            ["--sq-duration" as string]: square.duration,
          }}
        />
      ))}
    </div>
  );
}
