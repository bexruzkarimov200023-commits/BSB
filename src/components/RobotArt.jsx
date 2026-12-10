export default function RobotArt({ variant = 'atlas', className = '' }) {
  const palettes = {
    atlas: { shell: '#D9FF64', shade: '#9CCB34', eye: '#20251C', glow: '#F3FFCA' },
    nora: { shell: '#FFB99E', shade: '#E98368', eye: '#33241F', glow: '#FFF0E8' },
    bolt: { shell: '#9BC9FF', shade: '#5D93DA', eye: '#17283D', glow: '#E5F2FF' },
    pixel: { shell: '#C4A5FF', shade: '#9271D8', eye: '#291E3A', glow: '#F2EAFE' },
  }
  const colors = palettes[variant] || palettes.atlas

  return (
    <svg
      className={`robot-art ${className}`}
      viewBox="0 0 520 520"
      fill="none"
      role="img"
      aria-label={`${variant} roboti tasviri`}
    >
      <defs>
        <linearGradient id={`shell-${variant}`} x1="120" y1="110" x2="390" y2="415" gradientUnits="userSpaceOnUse">
          <stop stopColor={colors.glow} />
          <stop offset="0.55" stopColor={colors.shell} />
          <stop offset="1" stopColor={colors.shade} />
        </linearGradient>
        <linearGradient id={`body-${variant}`} x1="160" y1="340" x2="360" y2="480" gradientUnits="userSpaceOnUse">
          <stop stopColor={colors.shell} />
          <stop offset="1" stopColor={colors.shade} />
        </linearGradient>
      </defs>
      <ellipse cx="260" cy="468" rx="142" ry="19" fill="#121511" fillOpacity=".14" />
      <circle cx="260" cy="247" r="205" stroke="currentColor" strokeOpacity=".1" strokeDasharray="3 11" />
      <circle cx="260" cy="247" r="172" stroke="currentColor" strokeOpacity=".08" />
      <path d="M92 177a174 174 0 0 1 43-59" stroke={colors.shell} strokeWidth="5" strokeLinecap="round" />
      <circle cx="95" cy="180" r="7" fill={colors.shell} />
      <circle cx="408" cy="309" r="5" fill={colors.shell} />
      <rect x="215" y="323" width="90" height="43" rx="19" fill={colors.shade} />
      <path d="M168 376c0-20 16-36 36-36h112c20 0 36 16 36 36v71H168v-71Z" fill={`url(#body-${variant})`} />
      <path d="M203 394h114" stroke="#fff" strokeOpacity=".48" strokeWidth="5" strokeLinecap="round" />
      <rect x="130" y="369" width="37" height="91" rx="18.5" transform="rotate(12 130 369)" fill={colors.shell} />
      <rect x="355" y="369" width="37" height="91" rx="18.5" transform="rotate(-12 355 369)" fill={colors.shade} />
      <path d="M204 446v25m112-25v25" stroke="#22251f" strokeWidth="15" strokeLinecap="round" />
      <rect x="146" y="121" width="228" height="216" rx="79" fill={`url(#shell-${variant})`} />
      <path d="M202 127c28-16 87-18 117-2" stroke="#fff" strokeOpacity=".65" strokeWidth="8" strokeLinecap="round" />
      <rect x="181" y="202" width="158" height="72" rx="34" fill={colors.eye} />
      <circle cx="220" cy="238" r="13" fill={colors.shell} />
      <circle cx="300" cy="238" r="13" fill={colors.shell} />
      <circle cx="224" cy="233" r="4" fill="white" />
      <circle cx="304" cy="233" r="4" fill="white" />
      <path d="M237 296c13 10 33 10 46 0" stroke={colors.eye} strokeWidth="5" strokeLinecap="round" />
      <rect x="245" y="100" width="30" height="25" rx="12" fill={colors.shade} />
      <circle cx="260" cy="92" r="12" fill={colors.shell} stroke="white" strokeWidth="5" />
      <rect x="131" y="210" width="19" height="59" rx="9.5" fill={colors.shade} />
      <rect x="370" y="210" width="19" height="59" rx="9.5" fill={colors.shade} />
      <path d="M187 174c18-22 42-34 70-35" stroke="white" strokeOpacity=".4" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}
