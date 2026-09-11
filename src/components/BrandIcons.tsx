import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

// 1. OFFICIAL WHATSAPP LOGO
export const WhatsAppLogo: React.FC<IconProps> = ({ className = 'w-5 h-5', size }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    className={className}
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fill="#25D366"
      d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2z"
    />
    <path
      fill="#FFFFFF"
      d="M17.52 14.33c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.5-.89-.8-1.5-1.78-1.68-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5 0 1.48 1.08 2.9 1.23 3.1.15.2 2.13 3.25 5.15 4.56.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35z"
    />
  </svg>
);

// 2. OFFICIAL INSTAGRAM LOGO (Authentic App Icon with vibrant gradient squircle)
export const InstagramLogo: React.FC<IconProps> = ({ className = 'w-5 h-5', size }) => (
  <svg
    viewBox="0 0 256 256"
    width={size}
    height={size}
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ig-app-gradient" x1="0.1" y1="0.9" x2="0.9" y2="0.1">
        <stop offset="0%" stopColor="#fdf497" />
        <stop offset="5%" stopColor="#fdf497" />
        <stop offset="45%" stopColor="#fd5949" />
        <stop offset="60%" stopColor="#d6249f" />
        <stop offset="90%" stopColor="#285AEB" />
      </linearGradient>
    </defs>
    {/* Rounded App Squircle */}
    <rect width="256" height="256" rx="60" fill="url(#ig-app-gradient)" />
    {/* Camera Outer Rounded Box */}
    <rect
      x="44"
      y="44"
      width="168"
      height="168"
      rx="46"
      fill="none"
      stroke="#ffffff"
      strokeWidth="16"
    />
    {/* Camera Lens Center Circle */}
    <circle
      cx="128"
      cy="128"
      r="42"
      fill="none"
      stroke="#ffffff"
      strokeWidth="16"
    />
    {/* Top-Right Flash Dot */}
    <circle cx="184" cy="72" r="10" fill="#ffffff" />
  </svg>
);

// 3. OFFICIAL X (TWITTER) LOGO
export const XTwitterLogo: React.FC<IconProps> = ({ className = 'w-5 h-5', size }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    className={className}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

// 4. OFFICIAL TELEGRAM LOGO (Paper Airplane)
export const TelegramLogo: React.FC<IconProps> = ({ className = 'w-5 h-5', size }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="12" fill="#24A1DE" />
    <path
      fill="#FFFFFF"
      d="M5.4 11.6l11.7-4.5c.5-.2 1.1.2 1 .7l-2 9.4c-.1.6-.8.8-1.3.5l-3.3-2.5-1.6 1.5c-.2.2-.4.4-.8.4l.2-3.4 6.2-5.6c.3-.3-.1-.4-.4-.2L7.6 12.7l-3.3-1c-.6-.2-.6-.9.1-1.1z"
    />
  </svg>
);

// 5. OFFICIAL YOUTUBE LOGO (Red Badge with Play Icon)
export const YouTubeLogo: React.FC<IconProps> = ({ className = 'w-5 h-5', size }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    className={className}
    aria-hidden="true"
  >
    <path
      fill="#FF0000"
      d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"
    />
    <polygon fill="#FFFFFF" points="9.545,15.568 15.818,12 9.545,8.432" />
  </svg>
);

// 6. OFFICIAL YOUTUBE MUSIC LOGO
export const YouTubeMusicLogo: React.FC<IconProps> = ({ className = 'w-5 h-5', size }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="12" fill="#FF0000" />
    <circle cx="12" cy="12" r="7" fill="#000000" />
    <circle cx="12" cy="12" r="6" fill="#FF0000" />
    <polygon fill="#FFFFFF" points="10,8 16,12 10,16" />
  </svg>
);

// 7. OFFICIAL SPOTIFY LOGO
export const SpotifyLogo: React.FC<IconProps> = ({ className = 'w-5 h-5', size }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="12" fill="#1ED760" />
    <path
      fill="#000000"
      d="M17.34 17.06c-.2.34-.63.45-.97.23-2.67-1.63-6.03-2-9.98-1.1-.39.09-.77-.16-.86-.55-.09-.39.16-.77.55-.86 4.33-.99 8.07-.57 11.03 1.25.34.2.45.64.23.98zm1.36-3.03c-.26.4-.78.53-1.19.27-3.05-1.88-7.7-2.43-11.31-1.33-.46.14-.95-.12-1.09-.58-.14-.46.12-.95.58-1.09 4.14-1.25 9.27-.64 12.75 1.54.4.26.53.79.27 1.19zm.12-3.18c-3.66-2.17-9.7-2.37-13.22-1.3-.56.17-1.15-.15-1.32-.71-.17-.56.15-1.15.71-1.32 4.05-1.23 10.74-0.99 14.96 1.51.5.3.67.95.37 1.45-.3.51-.95.68-1.5.37z"
    />
  </svg>
);

// 8. OFFICIAL GOOGLE PAY LOGO (Authentic GPay symbol & colorway)
export const GooglePayLogo: React.FC<IconProps> = ({ className = 'w-5 h-5', size }) => (
  <svg
    viewBox="0 0 48 48"
    width={size}
    height={size}
    className={className}
    aria-hidden="true"
  >
    <rect width="48" height="48" rx="10" fill="#FFFFFF" />
    <path
      fill="#4285F4"
      d="M24 19.5v5.3h7.6c-.7 3.6-3.8 6.2-7.6 6.2-4.6 0-8.3-3.7-8.3-8.3s3.7-8.3 8.3-8.3c2 0 3.8.7 5.2 2l4-4C30.7 9.8 27.6 8.7 24 8.7 15.6 8.7 8.7 15.6 8.7 24S15.6 39.3 24 39.3c8.8 0 14.6-6.2 14.6-14.9 0-1-.1-1.9-.3-2.9H24z"
    />
    <path
      fill="#34A853"
      d="M12.1 28.7l5.2-4c-1.3-3.8.6-8.1 4.5-9.4 1.3-.4 2.8-.5 4.2-.3l4-4C23.8 9.3 16.5 11.2 13 16.9c-1.4 2.3-2 5-1.8 7.7.2 1.4.5 2.8.9 4.1z"
    />
    <path
      fill="#FBBC05"
      d="M24 39.3c3.6 0 7-1.2 9.7-3.4l-4.7-4c-2.9 2-6.9 1.6-9.3-.9l-5.3 4.1c3.1 3.2 6.3 4.2 9.6 4.2z"
    />
    <path
      fill="#EA4335"
      d="M33.7 35.9c3.1-2.6 4.9-6.5 4.9-11.8 0-1.1-.1-2.1-.3-3.1H24v5.3h7.6c-.7 3.6-3.8 6.2-7.6 6.2-.9 0-1.8-.2-2.6-.5l4.7 4c1.8.8 3.8 1.1 5.8 1.1.6 0 1.2-.4 1.8-1.2z"
    />
  </svg>
);

// 9. OFFICIAL PHONEPE LOGO (Authentic Devanagari 'पे' in purple squircle)
export const PhonePeLogo: React.FC<IconProps> = ({ className = 'w-5 h-5', size }) => (
  <svg
    viewBox="0 0 48 48"
    width={size}
    height={size}
    className={className}
    aria-hidden="true"
  >
    <rect width="48" height="48" rx="12" fill="#5F259F" />
    {/* Authentic PhonePe 'पे' Glyphs */}
    <path
      fill="#FFFFFF"
      d="M25.6 13.5c-.8 0-1.5.5-1.8 1.2l-2.4 5.8h-4.2c-.8 0-1.5.7-1.5 1.5v2.8c0 .8.7 1.5 1.5 1.5h1.2v6.2c0 2.2 1.8 4 4 4h2.2v4.8c0 .8.7 1.5 1.5 1.5h3.2c.8 0 1.5-.7 1.5-1.5v-4.8h1.2c5.8 0 10.2-4.2 10.2-10 0-5.8-4.4-10-10-10h-6.7v-3zm0 9.2h5.8c2.8 0 4.8 1.8 4.8 4.4s-2 4.4-4.8 4.4h-5.8v-8.8z"
    />
    {/* Top Accent Matra */}
    <path
      fill="#FFFFFF"
      d="M20.2 11.2c-.6-.6-1.5-.7-2.2-.2l-5.2 4.2c-.7.6-.8 1.6-.2 2.3.6.7 1.6.8 2.3.2l5.2-4.2c.7-.6.8-1.6.1-2.3z"
    />
  </svg>
);

// 10. OFFICIAL PAYTM LOGO (Dark blue rounded container with Paytm cyan branding)
export const PaytmLogo: React.FC<IconProps> = ({ className = 'w-5 h-5', size }) => (
  <svg
    viewBox="0 0 48 48"
    width={size}
    height={size}
    className={className}
    aria-hidden="true"
  >
    <rect width="48" height="48" rx="10" fill="#002E6E" />
    {/* 'Pay' in white */}
    <text
      x="8"
      y="28"
      fill="#FFFFFF"
      fontFamily="system-ui, -apple-system, sans-serif"
      fontSize="12"
      fontWeight="900"
      letterSpacing="-0.5"
    >
      Pay
    </text>
    {/* 'tm' in cyan */}
    <text
      x="27"
      y="28"
      fill="#00BAF2"
      fontFamily="system-ui, -apple-system, sans-serif"
      fontSize="12"
      fontWeight="900"
      letterSpacing="-0.5"
    >
      tm
    </text>
    <path
      fill="#00BAF2"
      d="M10 33h28v2H10z"
    />
  </svg>
);

// 11. OFFICIAL BHIM UPI LOGO (Official green & saffron double arrows + UPI mark)
export const BhimUpiLogo: React.FC<IconProps> = ({ className = 'w-5 h-5', size }) => (
  <svg
    viewBox="0 0 64 36"
    width={size}
    height={size}
    className={className}
    aria-hidden="true"
  >
    <rect width="64" height="36" rx="6" fill="#FFFFFF" />
    {/* Green slant stripe */}
    <polygon fill="#097939" points="14,6 20,6 14,30 8,30" />
    {/* Saffron / Orange slant stripe */}
    <polygon fill="#F37021" points="22,6 28,6 22,30 16,30" />
    {/* UPI Text in Dark Navy */}
    <text
      x="31"
      y="24"
      fill="#0D233A"
      fontFamily="system-ui, -apple-system, sans-serif"
      fontSize="14"
      fontWeight="900"
      fontStyle="italic"
      letterSpacing="-0.5"
    >
      UPI
    </text>
  </svg>
);
