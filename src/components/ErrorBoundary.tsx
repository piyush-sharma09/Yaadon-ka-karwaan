import React from 'react';
import { Radio, RefreshCw } from 'lucide-react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(_error: Error, _errorInfo: React.ErrorInfo) {
    // Graceful error capture
  }

  handleReload = () => {
    try {
      window.location.reload();
    } catch {
      this.setState({ hasError: false, error: null });
    }
  };

  handleResetState = () => {
    try {
      sessionStorage.clear();
      window.location.href = '/';
    } catch {
      this.setState({ hasError: false, error: null });
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950 p-4 text-white">
          <div className="relative max-w-md w-full rounded-3xl bg-zinc-900 border border-amber-500/30 p-6 sm:p-8 text-center shadow-[0_20px_60px_rgba(0,0,0,0.9)] backdrop-blur-2xl ring-1 ring-amber-400/20">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center mx-auto mb-4 text-amber-300 shadow-md">
              <Radio className="w-8 h-8 animate-pulse" />
            </div>

            <h1 className="text-xl font-bold font-serif text-amber-100 tracking-wide mb-1">
              Radio Signal Interrupted
            </h1>
            <p className="text-xs text-amber-300/80 font-serif italic mb-3">
              रेडियो सिग्नल पुनः ट्यून किया जा रहा है...
            </p>

            <p className="text-xs text-white/70 font-sans mb-6 leading-relaxed">
              We encountered a slight audio frequency hiccup. Click below to reconnect to the live nostalgic broadcast.
            </p>

            <div className="flex flex-col gap-2.5">
              <button
                onClick={this.handleReload}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 text-zinc-950 font-bold font-serif text-sm shadow-[0_4px_15px_rgba(245,158,11,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Reconnect Radio Broadcast</span>
              </button>

              <button
                onClick={this.handleResetState}
                className="w-full py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs font-mono transition-colors cursor-pointer"
              >
                Reset Audio Cache &amp; Home
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
