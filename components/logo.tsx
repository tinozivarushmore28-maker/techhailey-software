export default function Logo() {
  return (
    <div className="relative w-12 h-12 flex items-center justify-center">
      {/* Outer tech-inspired circle with gradient */}
      <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#00ffff] to-[#0099ff] opacity-20 blur-sm"></div>

      {/* Main logo background */}
      <div className="relative w-12 h-12 rounded-lg bg-gradient-to-br from-[#0a0f2c] to-[#1a1f3a] border border-[#00ffff]/50 flex items-center justify-center overflow-hidden">
        {/* Tech circuit pattern - subtle background */}
        <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 48 48">
          <path d="M12 12h24v24H12z" fill="none" stroke="#00ffff" strokeWidth="0.5" />
          <circle cx="12" cy="12" r="1.5" fill="#00ffff" />
          <circle cx="36" cy="12" r="1.5" fill="#00ffff" />
          <circle cx="12" cy="36" r="1.5" fill="#00ffff" />
          <circle cx="36" cy="36" r="1.5" fill="#00ffff" />
        </svg>

        {/* TH letters with tech style */}
        <div className="relative z-10 flex items-center justify-center font-bold">
          <span className="text-lg font-black text-transparent bg-gradient-to-r from-[#00ffff] via-white to-[#00ffff] bg-clip-text leading-none">
            TH
          </span>
        </div>
      </div>

      {/* Animated glow effect */}
      <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#00ffff]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  )
}
