interface LogoProps {
  size?: number;
  light?: boolean;
  showText?: boolean;
}

export default function Logo({ size = 32, light = false, showText = true }: LogoProps) {
  return (
    <span className="flex items-center gap-2 min-w-0">
      <img src="/logo-mark.png" alt="TOS Travel Agency" width={size} height={size} style={{ width: size, height: size }} className="shrink-0 object-contain" />
      {showText && (
        <span className={`font-display font-bold leading-none tracking-tight ${light ? 'text-white' : 'text-secondary-800'}`} style={{ fontSize: size * 0.5 }}>
          TOS <span className={light ? 'text-white/80' : 'text-secondary-500'}>Travel</span>
        </span>
      )}
    </span>
  );
}
