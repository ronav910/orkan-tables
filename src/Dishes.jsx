const wine = "#601426", butter = "#f8e08e", sea = "#2f6f8f", leaf = "#4f7a3a", coral = "#ec6b4e", cream = "#fffaf0", lemon = "#f2c230", shade = "#e9dfc9";

const ring = (n, make) => Array.from({ length: n }, (_, i) => make((i / n) * 360, i));

function Plate({ r = 100, rim = cream, children }) {
  return (
    <>
      <ellipse cx="4" cy="9" rx={r} ry={r} fill={wine} opacity="0.16" />
      <circle r={r} fill={rim} />
      <circle r={r * 0.74} fill={shade} />
      <circle r={r * 0.72} fill={cream} />
      {children}
    </>
  );
}

const Lemon = () => (
  <>
    <circle r="22" fill={lemon} />
    <circle r="18" fill={cream} />
    {ring(8, (a) => (
      <path key={a} d="M0 -3L5 -15A16 16 0 0 0 -5 -15Z" fill={lemon} transform={`rotate(${a})`} />
    ))}
  </>
);

const Sprig = ({ color = leaf }) => (
  <g fill="none" stroke={color} strokeWidth="6" strokeLinecap="round">
    <path d="M0 42C2 14 -3 -10 2 -42" />
    <path d="M0 22L-15 6M0 8L16 -8M-1 -8L-14 -24M0 -20L13 -36" />
  </g>
);

export const Fish = () => (
  <Plate rim="#b9d9e0">
    <g transform="rotate(-24)">
      <path d="M-62 0C-38 -34 18 -34 44 0C18 34 -38 34 -62 0Z" fill={sea} />
      <path d="M40 0L72 -24C66 -8 66 8 72 24Z" fill={sea} />
      <path d="M-62 0C-38 16 18 18 44 0C18 34 -38 34 -62 0Z" fill="#8fbccb" />
      <circle cx="-42" cy="-5" r="4" fill={cream} />
      <path d="M-26 -18q9 17 0 34M-8 -20q9 20 0 38M10 -17q8 17 0 32" stroke={cream} strokeWidth="3" fill="none" />
    </g>
    <g transform="translate(42 44) scale(.8)"><Lemon /></g>
    <g transform="translate(-34 46) rotate(70) scale(.75)"><Sprig /></g>
  </Plate>
);

export const Peas = () => (
  <Plate rim={coral}>
    <circle r="66" fill="#a9c46c" />
    {ring(9, (a, i) => (
      <circle key={a} r="10" cx={Math.cos(a) * (18 + i * 4)} cy={Math.sin(a) * (18 + i * 4)} fill={leaf} />
    ))}
    <path d="M-44 6q22 -30 44 -6t44 -8" stroke={cream} strokeWidth="7" fill="none" strokeLinecap="round" />
    <g transform="translate(10 -16) rotate(28) scale(.7)"><Sprig color={wine} /></g>
  </Plate>
);

export const Tart = () => (
  <Plate rim={sea}>
    <circle r="60" fill="#d79a4a" />
    <circle r="51" fill={lemon} />
    {ring(12, (a) => (
      <circle key={a} cy="-55" r="8" fill="#c78437" transform={`rotate(${a})`} />
    ))}
    {ring(6, (a) => (
      <path key={a} d="M0 -9C15 -22 14 -38 0 -44C-14 -38 -15 -22 0 -9Z" fill={cream} transform={`rotate(${a})`} />
    ))}
    <circle r="8" fill={coral} />
  </Plate>
);

const Glass = ({ fill }) => (
  <>
    <circle cx="3" cy="6" r="36" fill={wine} opacity="0.14" />
    <circle r="36" fill={cream} />
    <circle r="29" fill={fill} />
    <path d="M-17 -13A22 22 0 0 1 3 -23" stroke={cream} strokeWidth="5" fill="none" strokeLinecap="round" />
  </>
);

/** A set table, seen from above. */
export function SetTable() {
  return (
    <svg className="set-table" viewBox="0 0 640 640" role="img" aria-label="Drawing of a table with fish, pea soup, a lemon tart and wine">
      <g transform="translate(395 205) scale(1.72)"><Fish /></g>
      <g transform="translate(158 330) scale(1.3)"><Peas /></g>
      <g transform="translate(420 490) scale(1.22)"><Tart /></g>
      <g transform="translate(150 130) scale(1.15)"><Glass fill={wine} /></g>
      <g transform="translate(588 398)"><Glass fill="#e9d79a" /></g>
      <g transform="translate(236 520) rotate(14)"><Lemon /></g>
      <g transform="translate(262 72) rotate(-50)"><Sprig /></g>
      <g transform="translate(52 498) rotate(24)" fill={wine}>
        <rect x="-5" y="-20" width="10" height="112" rx="5" />
        <path d="M-17 -84h7v42h6v-42h8v42h6v-42h7v50q0 20 -17 20t-17 -20z" />
      </g>
    </svg>
  );
}

export function Dish({ of: Of }) {
  return (
    <svg viewBox="-112 -112 226 230" aria-hidden="true">
      <Of />
    </svg>
  );
}
