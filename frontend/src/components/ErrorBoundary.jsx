import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('UI crash caught by ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 24, color: '#fff', fontFamily: 'Inter, sans-serif' }}>
          <h2>Something went wrong in AleoPay UI.</h2>
          <p>Please refresh. If this keeps happening, check browser console and env config.</p>
        </div>
      );
    }
    return this.props.children;
  }
}
