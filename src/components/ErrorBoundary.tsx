import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-3xl border border-white/15 bg-[#121212] p-6 space-y-4">
            <h1 className="text-xl font-bold uppercase tracking-wide text-white">
              Something went wrong
            </h1>
            <p className="text-sm text-[#D7E2EA]/80 break-words">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="contact-pill-btn cursor-pointer rounded-full px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-white"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
