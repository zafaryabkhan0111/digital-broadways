export const LogoMark = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="dbx-g" x1="8" y1="56" x2="56" y2="8" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#38BDF8" />
        <stop offset="1" stopColor="#8B5CF6" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="14" fill="#0C1322" />
    <rect x="1" y="1" width="62" height="62" rx="13" stroke="#26334A" strokeWidth="2" fill="none" />
    <circle cx="20" cy="44" r="5" fill="#38BDF8" />
    <path d="M20 30a14 14 0 0 1 14 14" stroke="url(#dbx-g)" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M20 16a28 28 0 0 1 28 28" stroke="url(#dbx-g)" strokeWidth="5" fill="none" strokeLinecap="round" />
  </svg>
);

export default function Logo({ size = 36 }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={size} />
      <span className="font-display text-lg font-semibold leading-none tracking-tight text-white">
        Digital
        <span className="text-gradient"> Broadways</span>
        <span className="mt-1 block font-body text-[9px] font-medium uppercase tracking-[0.28em] text-ice">
          Build · Automate · Grow
        </span>
      </span>
    </span>
  );
}
