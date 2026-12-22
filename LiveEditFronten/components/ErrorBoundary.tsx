import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Top-level error boundary: if a component throws while rendering, show a
 * friendly fallback with a reload button instead of a blank page.
 * Colors come from the theme CSS variables in index.html (--bg, --text, …),
 * so the fallback stays readable in both dark and light themes.
 * No stack traces are shown to users and no external service is contacted.
 */
class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    // Log for developers only; nothing user-visible, nothing sent anywhere.
    console.error('LiveEdit crashed while rendering:', error, info.componentStack);
  }

  private handleReload = (): void => {
    window.location.reload();
  };

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        role="alert"
        className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 text-center"
        style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
      >
        <i className="fas fa-triangle-exclamation text-3xl" style={{ color: '#00ff41' }} aria-hidden="true"></i>
        <h1 className="text-lg font-bold uppercase tracking-widest" style={{ color: 'var(--text-strong)' }}>
          Something went wrong
        </h1>
        <p className="text-sm max-w-md" style={{ color: 'var(--muted-strong)' }}>
          The app hit an unexpected error. Reloading the page usually fixes it —
          your saved work should still be there.
        </p>
        <button
          type="button"
          onClick={this.handleReload}
          className="px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all"
          style={{ backgroundColor: '#00ff41', color: '#000000' }}
        >
          Reload page
        </button>
      </div>
    );
  }
}

export default ErrorBoundary;
