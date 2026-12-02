import { Component } from 'react';

/* Stops a WebGL failure (old device, WebGL disabled) from blanking the page. */
const hasWebGL = (() => {
  try {
    const c = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (c.getContext('webgl') || c.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
})();

class SafeCanvas extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: !hasWebGL };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return this.props.fallback ?? null;
    return this.props.children;
  }
}

export default SafeCanvas;
