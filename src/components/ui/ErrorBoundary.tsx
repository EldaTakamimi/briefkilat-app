import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Terjadi kesalahan saat memuat tampilan.',
    };
  }

  handleRecover = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-[16px] specular-surface-1 p-5 text-center space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#EF4444]/12 border border-[#EF4444]/35 text-[#EF4444] flex items-center justify-center mx-auto">
            <AlertTriangle className="w-5 h-5" strokeWidth={1.5} />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#F7F8F8]">
              Gagal memuat modul layar
            </p>
            <p className="text-xs text-[#9CA3AF]">{this.state.errorMessage}</p>
          </div>
          <button
            type="button"
            onClick={this.handleRecover}
            className="min-h-[40px] inline-flex items-center gap-1.5 rounded-[10px] bg-[#5E6AD2] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6B77DF] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Muat Ulang Tampilan</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
