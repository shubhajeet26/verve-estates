import { Component, type ReactNode } from 'react'

/** Catches WebGL/three runtime errors and shows the static fallback instead. */
export class SceneErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(err: unknown) {
    if (import.meta.env.DEV) console.warn('[3D] scene failed, using fallback:', err)
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
