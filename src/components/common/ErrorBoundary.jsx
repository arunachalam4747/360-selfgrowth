import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="container" style={{ paddingBlock: '80px', textAlign: 'center' }}>
          <h1>Self Growth 360</h1>
          <p>
            ఏదో సాంకేతిక సమస్య వచ్చింది. దయచేసి పేజీని రీలోడ్ చేయండి.
            <br />
            Something went wrong while displaying this page. Please reload.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => window.location.assign('/')}
          >
            Reload / రీలోడ్
          </button>
        </main>
      );
    }
    return this.props.children;
  }
}
