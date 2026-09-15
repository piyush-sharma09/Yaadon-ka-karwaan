import React, { useState, useEffect, useCallback } from 'react';
import { 
  ArrowLeft,
  Heart, 
  QrCode, 
  Copy, 
  Check, 
  IndianRupee, 
  Sparkles, 
  Smartphone,
  Mail,
  ExternalLink
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { InstagramLogo } from '../components/BrandIcons';
import { 
  DISPLAY_SUPPORT_EMAIL, 
  MAILTO_SUPPORT_EMAIL, 
  INSTAGRAM_HANDLE, 
  INSTAGRAM_URL,
  getGmailComposeUrl
} from '../config/emailConfig';
import { goBack } from '../router';

interface SupportScreenProps {
  onBack?: () => void;
}

type AmountPreset = '1' | '10' | '50' | 'custom';

export const SupportScreen: React.FC<SupportScreenProps> = React.memo(({ onBack }) => {
  const [selectedPreset, setSelectedPreset] = useState<AmountPreset>('10');
  const [customAmount, setCustomAmount] = useState<string>('100');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copiedUpi, setCopiedUpi] = useState<boolean>(false);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      goBack('/');
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleBack();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handlePresetSelect = (preset: AmountPreset) => {
    setSelectedPreset(preset);
    setValidationError(null);
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value.replace(/[^0-9]/g, '');
    if (rawVal === '') {
      setCustomAmount('');
      setValidationError(null);
      return;
    }

    const numVal = parseInt(rawVal, 10);
    if (numVal > 499) {
      setCustomAmount(rawVal);
      setValidationError('Maximum amount for Pay Now is ₹499.');
    } else if (numVal < 1) {
      setCustomAmount(rawVal);
      setValidationError('Minimum amount is ₹1.');
    } else {
      setCustomAmount(rawVal);
      setValidationError(null);
    }
  };

  const getEffectiveAmount = (): number | null => {
    if (selectedPreset === 'custom') {
      const parsed = parseInt(customAmount, 10);
      if (isNaN(parsed) || parsed < 1 || parsed > 499) {
        return null;
      }
      return parsed;
    }
    return parseInt(selectedPreset, 10);
  };

  const handlePayNow = () => {
    let amountToPay: number | null = null;
    if (selectedPreset === 'custom') {
      const parsed = parseInt(customAmount, 10);
      if (isNaN(parsed) || parsed < 1) {
        setValidationError('Please enter a valid amount (Minimum ₹1).');
        return;
      }
      if (parsed > 499) {
        setValidationError('Maximum amount for Pay Now is ₹499.');
        return;
      }
      amountToPay = parsed;
    } else {
      amountToPay = parseInt(selectedPreset, 10);
    }

    if (!amountToPay || amountToPay < 1 || amountToPay > 499) {
      setValidationError('Maximum amount for Pay Now is ₹499.');
      return;
    }

    const upiId = 'work.piyush@fam';
    const payeeName = 'Yaadon Ka Karwaan';
    const transactionNote = 'Thanks for supporting Yaadon Ka Karwaan 🌸';
    const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&am=${amountToPay}&cu=INR&tn=${encodeURIComponent(transactionNote)}`;

    try {
      window.location.href = upiUri;
    } catch {
      // Graceful fallback
    }
  };

  const handleScanQrToPay = () => {
    const upiId = 'work.piyush@fam';
    const payeeName = 'Yaadon Ka Karwaan';
    const transactionNote = 'Thanks for supporting Yaadon Ka Karwaan 🌸';
    const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&cu=INR&tn=${encodeURIComponent(transactionNote)}`;

    try {
      window.location.href = upiUri;
    } catch {
      // Graceful fallback
    }
  };

  const handleCopyUpi = useCallback(() => {
    const upiId = 'work.piyush@fam';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(upiId).then(() => {
        setCopiedUpi(true);
        setTimeout(() => setCopiedUpi(false), 2500);
      }).catch(() => {
        fallbackCopyText(upiId);
      });
    } else {
      fallbackCopyText(upiId);
    }
  }, []);

  const fallbackCopyText = (text: string) => {
    try {
      const input = document.createElement('input');
      input.value = text;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2500);
    } catch {
      // Ignore
    }
  };

  const effectiveAmount = getEffectiveAmount();
  const isPayDisabled = effectiveAmount === null || effectiveAmount < 1 || effectiveAmount > 499;

  return (
    <div 
      className="relative min-h-[100vh] min-h-[100dvh] w-full flex flex-col bg-zinc-950 text-white select-none pointer-events-auto overflow-y-auto custom-scrollbar animate-in fade-in duration-200"
      style={{
        paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(2rem, env(safe-area-inset-bottom, 0px))',
      }}
    >
      {/* Top Header Navigation Bar */}
      <header className="sticky top-0 z-20 px-4 sm:px-8 py-3.5 sm:py-4 bg-zinc-950/90 backdrop-blur-xl border-b border-white/10 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <button
            onClick={handleBack}
            aria-label="Back to Radio"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/90 hover:text-white transition-all cursor-pointer text-xs sm:text-sm font-serif group active:scale-95 border border-white/10"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Radio</span>
          </button>

          <div className="h-5 w-[1px] bg-white/15 hidden sm:block" />

          <div>
            <h1 className="text-base sm:text-lg font-bold font-serif text-amber-100 flex items-center gap-2">
              <span>Support Yaadon Ka Karwaan</span>
            </h1>
            <p className="text-[11px] text-amber-300/80 font-serif italic hidden sm:block">
              Keep Old Bollywood Melodies 100% Ad-Free &amp; Independent
            </p>
          </div>
        </div>
      </header>

      {/* Main Full-Screen Body */}
      <main className="flex-1 w-full max-w-xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-5">
        
        {/* Intro Card */}
        <div className="bg-zinc-900/70 border border-white/15 rounded-2xl p-5 sm:p-6 shadow-lg backdrop-blur-md text-center">
          <div className="flex justify-center mb-3">
            <Logo className="w-44 sm:w-52" />
          </div>
          <h2 className="text-lg sm:text-xl font-bold font-serif text-amber-300 tracking-wide mb-2">
            Thanks for supporting Yaadon Ka Karwaan 🌸
          </h2>
          <p className="text-white/85 text-xs sm:text-sm leading-relaxed font-sans">
            If this little retro player brought back happy memories for you, you can support our independent project by sending a contribution of your choice.
          </p>
        </div>

        {/* SECTION 1: PAY NOW & AMOUNT PRESETS */}
        <div className="bg-zinc-900/60 border border-amber-500/20 rounded-2xl p-5 sm:p-6 shadow-lg space-y-4">
          <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm sm:text-base">
            <IndianRupee className="w-4 h-4" />
            <span className="tracking-wide">Select Contribution Amount</span>
          </div>

          {/* Quick Amount Buttons */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {(['1', '10', '50'] as const).map((amt) => {
              const isSelected = selectedPreset === amt;
              return (
                <button
                  key={amt}
                  type="button"
                  onClick={() => handlePresetSelect(amt)}
                  aria-label={`Select contribution amount of ₹${amt}`}
                  aria-pressed={isSelected}
                  className={`py-2.5 px-2 rounded-xl text-sm sm:text-base font-bold transition-all duration-200 border flex items-center justify-center cursor-pointer ${
                    isSelected
                      ? 'bg-amber-400/20 border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.25)] scale-[1.02]'
                      : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  ₹{amt}
                </button>
              );
            })}

            {/* Custom Preset Button */}
            <button
              type="button"
              onClick={() => handlePresetSelect('custom')}
              aria-label="Select custom contribution amount"
              aria-pressed={selectedPreset === 'custom'}
              className={`py-2.5 px-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border flex items-center justify-center cursor-pointer ${
                selectedPreset === 'custom'
                  ? 'bg-amber-400/20 border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.25)] scale-[1.02]'
                  : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              Custom
            </button>
          </div>

          {/* Custom Amount Input Field */}
          {selectedPreset === 'custom' && (
            <div className="pt-2 animate-in fade-in slide-in-from-top-2 duration-200 space-y-2">
              <label htmlFor="custom-amount-input" className="block text-xs sm:text-sm text-white/80 font-medium">
                Enter Amount (₹1 - ₹499)
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-amber-400 font-bold text-base select-none">₹</span>
                <input
                  id="custom-amount-input"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={customAmount}
                  onChange={handleCustomAmountChange}
                  placeholder="e.g. 100"
                  className="w-full bg-black/40 border border-white/20 focus:border-amber-400 rounded-xl pl-8 pr-4 py-2.5 text-white text-base font-semibold focus:outline-none focus:ring-1 focus:ring-amber-400 placeholder:text-white/30"
                />
              </div>
              <div className="flex items-center justify-between text-xs text-white/60 pt-0.5">
                <span>Custom amount • Max ₹499</span>
                <span className="text-amber-400/80">Whole rupee amounts only</span>
              </div>
            </div>
          )}

          {/* Validation Error Message */}
          {validationError && (
            <div role="alert" className="p-2.5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-xs sm:text-sm flex items-center gap-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Primary Pay Now Action Button */}
          <button
            type="button"
            onClick={handlePayNow}
            disabled={isPayDisabled}
            aria-label={`Pay ${effectiveAmount ? `₹${effectiveAmount}` : ''} now via UPI`}
            className={`w-full py-3 sm:py-3.5 px-4 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all duration-200 shadow-lg ${
              isPayDisabled
                ? 'bg-white/10 text-white/40 cursor-not-allowed border border-white/5'
                : 'bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-zinc-950 shadow-[0_4px_20px_rgba(245,158,11,0.3)] hover:scale-[1.01] active:scale-[0.99] border border-amber-300/40 cursor-pointer'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>Pay Now {effectiveAmount ? `(₹${effectiveAmount})` : ''}</span>
          </button>

          {/* Supported UPI Apps Text */}
          <div className="pt-2.5 pb-0.5 border-t border-white/10 flex items-center justify-center gap-1.5 text-center text-xs text-amber-200/90 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>All UPI apps supported • Google Pay, PhonePe, Paytm, BHIM &amp; more</span>
          </div>
        </div>

        {/* SECTION 2: SCAN & PAY (QR CODE ALTERNATIVE) */}
        <div className="bg-zinc-900/60 border border-white/15 rounded-2xl p-5 sm:p-6 shadow-lg space-y-4">
          <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm sm:text-base">
            <QrCode className="w-4 h-4" />
            <span className="tracking-wide">Scan &amp; Pay</span>
          </div>

          <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
            You can pay any amount through the QR code with any UPI application.
          </p>

          {/* QR Code Container & Scan QR to Pay Action */}
          <div className="flex flex-col items-center justify-center pt-1 pb-2 space-y-3">
            <div className="p-3 bg-white rounded-2xl shadow-xl border border-white/20 inline-block max-w-[210px] sm:max-w-[230px]">
              <img
                src="/qr_card.webp"
                alt="Scan and pay with any BHIM UPI app to support Yaadon Ka Karwaan"
                width={206}
                height={206}
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (target.src !== '/qr_card.png') {
                    target.src = '/qr_card.png';
                  }
                }}
                className="w-full h-auto rounded-xl object-contain block"
              />
            </div>

            <button
              type="button"
              onClick={handleScanQrToPay}
              aria-label="Scan QR to Pay via UPI"
              className="w-full max-w-[260px] py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-200 shadow-md bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-zinc-950 shadow-[0_4px_15px_rgba(245,158,11,0.25)] hover:scale-[1.01] active:scale-[0.99] border border-amber-300/40 cursor-pointer"
            >
              <QrCode className="w-4 h-4" />
              <span>Scan QR to Pay</span>
            </button>
          </div>

          {/* UPI ID Info & Copy Action */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-black/40 border border-white/10 rounded-xl p-3 sm:px-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <span className="text-white/60">UPI ID:</span>
              <span className="font-mono font-semibold text-amber-300 select-all">work.piyush@fam</span>
            </div>
            
            <button
              type="button"
              onClick={handleCopyUpi}
              aria-label="Copy UPI ID to clipboard"
              className="w-full sm:w-auto px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/90 hover:text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-all border border-white/10 active:scale-95 cursor-pointer"
            >
              {copiedUpi ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-amber-300" />
                  <span>Copy UPI ID</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* SECTION 3: CONTACT & INQUIRIES */}
        <div className="bg-zinc-900/60 border border-white/10 rounded-2xl p-5 sm:p-6 shadow-lg space-y-3 text-center sm:text-left">
          <h3 className="text-sm sm:text-base font-bold font-serif text-amber-300 flex items-center justify-center sm:justify-start gap-2">
            <Mail className="w-4 h-4 text-amber-400" />
            <span>Questions or Support Inquiries</span>
          </h3>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
            Need help with a contribution, have feedback, or want to connect with the developer? Reach out anytime:
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-1">
            <a
              href={MAILTO_SUPPORT_EMAIL}
              aria-label={`Send email to ${DISPLAY_SUPPORT_EMAIL}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/30 text-amber-300 text-xs font-mono transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{DISPLAY_SUPPORT_EMAIL}</span>
            </a>
            <a
              href={getGmailComposeUrl('Support Inquiry — Yaadon Ka Karwaan')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open support inquiry in Gmail web compose"
              title="Open in Gmail (Web compose fallback for desktop)"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-800/80 hover:bg-zinc-700/80 border border-white/10 hover:border-amber-400/30 text-zinc-200 text-xs font-sans transition-colors cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 text-red-400" />
              <span>Open Gmail</span>
              <ExternalLink className="w-3 h-3 text-white/40" />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-pink-500/15 hover:bg-pink-500/25 border border-pink-500/30 text-pink-300 text-xs font-serif transition-colors"
            >
              <InstagramLogo className="w-3.5 h-3.5" />
              <span>{INSTAGRAM_HANDLE}</span>
            </a>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center text-xs text-white/50 flex items-center justify-center gap-1.5 pt-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-400/60" />
          <span>Heartfelt thank you for keeping old memories alive.</span>
        </div>

      </main>
    </div>
  );
});

SupportScreen.displayName = 'SupportScreen';
export default SupportScreen;
