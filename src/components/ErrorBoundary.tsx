import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Unhandled Application Error:', error, errorInfo);
  }

  private handleReset = () => {
    window.location.hash = '';
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-[#020617] text-white flex items-center justify-center p-6 text-center">
          <div className="max-w-lg w-full bg-[#071D49]/80 border border-[#FE5000]/50 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-[#FE5000]/20 border border-[#FE5000]/40 flex items-center justify-center mx-auto text-[#FE5000] text-3xl font-black">
              2X
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold font-exo text-white">
                Interface State Reset Required
              </h2>
              <p className="text-[17px] text-slate-300 leading-relaxed font-normal">
                An unexpected interface anomaly was intercepted. Your session data remains safe.
              </p>
            </div>
            <button
              type="button"
              onClick={this.handleReset}
              className="w-full py-4 px-6 rounded-full bg-[#FE5000] hover:bg-[#FE5000]/90 text-black font-extrabold text-[18px] transition-all cursor-pointer shadow-lg shadow-[#FE5000]/25"
            >
              Restart Platform Session
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
