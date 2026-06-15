import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_error: Error): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-950">
          <div className="glass-card glass-glow-red max-w-md w-full mx-4 text-center">
            {/* Red icon */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center border border-red-500/40">
                <AlertTriangle className="w-8 h-8 text-red-400" />
              </div>
            </div>

            {/* Title */}
            <h1 className="text-2xl font-bold text-red-400 mb-3">
              Server Connection Offline
            </h1>

            {/* Instruction */}
            <p className="text-gray-300 text-sm leading-relaxed mb-8">
              Please start the Python backend on port 8000 and reload the page.
            </p>

            {/* Reload button */}
            <button
              onClick={() => window.location.reload()}
              className="
                w-full py-3 px-6 rounded-xl font-semibold text-sm
                bg-red-500/20 text-red-300 border border-red-500/40
                hover:bg-red-500/30 hover:text-red-200 hover:border-red-400/60
                active:scale-95
                transition-all duration-200
                focus:outline-none focus:ring-2 focus:ring-red-500/50
              "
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

export default ErrorBoundary;
