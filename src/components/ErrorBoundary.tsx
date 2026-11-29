import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Handled by light-mode fallback UI below.
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FFFFFF] text-[#202124] flex items-center justify-center px-6">
          <div className="max-w-md w-full bg-[#F8F9FA] border border-[#E0E2E7] rounded-[24px] p-8">
            <h1 className="font-display text-xl font-semibold text-[#202124]">
              Something went wrong
            </h1>
            <p className="mt-2 text-sm text-[#5F6368] leading-relaxed">
              Reload the page to restore the calculator.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-6 inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 text-sm font-medium rounded-full bg-[#1A73E8] hover:bg-[#1765CC] text-[#FFFFFF] transition-colors cursor-pointer"
            >
              Reload
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
