import { useEffect, useState } from 'react';

interface PageTransitionProps {
  visible: boolean;
  onComplete: () => void;
}

export default function PageTransition({ visible, onComplete }: PageTransitionProps) {
  const [stage, setStage] = useState<'idle' | 'cover' | 'reveal' | 'idle2'>('idle');

  useEffect(() => {
    if (!visible) {
      setStage('idle');
      return;
    }
    // Sequence: cover screen -> reveal content -> clear
    const t1 = setTimeout(() => setStage('cover'), 0);
    const t2 = setTimeout(() => setStage('reveal'), 300);
    const t3 = setTimeout(() => { setStage('idle2'); onComplete(); }, 600);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [visible, onComplete]);

  if (stage === 'idle') return null;

  const isCover = stage === 'cover';
  const isReveal = stage === 'reveal';
  const opacity = isReveal ? 0 : isCover ? 1 : 0;

  return (
    <div
      className={`fixed inset-0 z-[60] pointer-events-none transition-all duration-300 ease-out ${
        opacity === 0 ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ pointerEvents: stage === 'idle2' ? 'none' : 'auto' }}
    >
      {/* Mask overlay */}
      <div className="absolute inset-0 bg-white" />
      {/* Diagonal wipe line */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-transparent via-white to-transparent opacity-0"
        style={{
          clipPath: isCover
            ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'
            : 'polygon(0 0, 100% 0, 0 100%, 0 0)',
          transform: isReveal ? 'translateX(100%)' : 'translateX(-100%)',
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      />
    </div>
  );
}