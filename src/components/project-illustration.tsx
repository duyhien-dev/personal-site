// Hình minh hoạ tự động cho dự án chưa có ảnh thật.
// Muốn dùng ảnh thật: thêm "image" cho dự án trong src/lib/projects.ts.

function hashString(s: string) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

export function ProjectIllustration({ title }: { title: string }) {
  const seed = hashString(title);
  // Độ dài các "dòng code" thay đổi theo tên dự án để mỗi dự án trông khác nhau
  const lines = Array.from({ length: 7 }, (_, i) => 30 + ((seed >> (i * 3)) % 9) * 22);
  const initials = title
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

  return (
    <svg
      viewBox="0 0 400 250"
      role="img"
      aria-label={`Hình minh hoạ dự án ${title}`}
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="400" height="250" fill="var(--muted)" />
      <rect x="28" y="28" width="344" height="210" rx="10" fill="var(--card)" stroke="var(--border)" />
      <circle cx="48" cy="46" r="5" fill="var(--border)" />
      <circle cx="64" cy="46" r="5" fill="var(--border)" />
      <circle cx="80" cy="46" r="5" fill="var(--border)" />
      <line x1="28" y1="64" x2="372" y2="64" stroke="var(--border)" />
      {lines.map((w, i) => (
        <rect
          key={i}
          x={48 + (i % 3 === 2 ? 20 : 0)}
          y={82 + i * 20}
          width={w}
          height="8"
          rx="4"
          fill={i % 3 === 0 ? "var(--primary)" : "var(--border)"}
          opacity={i % 3 === 0 ? 0.7 : 1}
        />
      ))}
      <text
        x="352"
        y="222"
        textAnchor="end"
        fontFamily="var(--font-geist-mono), monospace"
        fontSize="44"
        fontWeight="700"
        fill="var(--primary)"
        opacity="0.9"
      >
        {initials}
      </text>
    </svg>
  );
}
