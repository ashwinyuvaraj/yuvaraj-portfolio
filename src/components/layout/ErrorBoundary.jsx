import { Component } from 'react';
import { RefreshCw } from 'lucide-react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Portfolio render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center px-6 bg-paper dark:bg-ink">
          <div className="text-center max-w-md">
            <h1 className="text-2xl font-display font-semibold text-indigo dark:text-paper">
              Something interrupted the signal.
            </h1>
            <p className="text-violet/80 dark:text-slate/85 mt-3">
              Refresh the page to reconnect. If this keeps happening, reach out via email.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-primary mt-7 mx-auto"
            >
              <RefreshCw size={15} /> Refresh
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
