import React from 'react';

interface LogoProps {
  className?: string;
  style?: React.CSSProperties;
  priority?: boolean;
}

export const Logo: React.FC<LogoProps> = React.memo(({ 
  className = '', 
  style,
  priority = false
}) => {
  const [src, setSrc] = React.useState<string>('/logo.webp');

  return (
    <div 
      className={`inline-flex items-center justify-center select-none ${className}`} 
      style={style}
    >
      <img
        src={src}
        alt="Yaadon Ka Karwaan | यादों का कारवाँ — Retro Bollywood Radio Logo"
        width={1536}
        height={1024}
        referrerPolicy="no-referrer"
        decoding="async"
        loading={priority ? 'eager' : 'lazy'}
        // @ts-ignore
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => {
          if (src === '/logo.webp') {
            setSrc('/logo.png');
          } else if (src === '/logo.png') {
            setSrc('/appicon-256.webp');
          }
        }}
        className="w-full h-auto object-contain aspect-[3/2] drop-shadow-[0_8px_20px_rgba(0,0,0,0.65)] pointer-events-none select-none max-h-[min(38vh,38dvh,320px)]"
      />
    </div>
  );
});

Logo.displayName = 'Logo';
