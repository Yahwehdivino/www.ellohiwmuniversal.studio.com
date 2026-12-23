import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Unexpected application error.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('Application ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#061A40] text-[#F7F4E8]">
          <div className="max-w-lg w-full rounded-xl border border-[#D99A24]/40 bg-[#0A2352] p-8 space-y-4">
            <h1 className="font-display text-xl font-semibold text-[#FFD86A]">
              JOURNEY ELLOHIWM®
            </h1>
            <p className="text-sm text-[#C9CCD0]">
              Se produjo un error inesperado en la interfaz. Puede recargar la sesión de forma segura.
            </p>
            <pre className="text-xs font-mono-tabular bg-[#041330] p-3 rounded-lg overflow-x-auto text-[#C9CCD0] border border-white/10">
              {this.state.message}
            </pre>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2.5 rounded-lg bg-[#0874D5] hover:bg-[#21A8F6] text-white text-sm font-medium transition-corporate cursor-pointer"
            >
              Recargar plataforma / Reload
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
