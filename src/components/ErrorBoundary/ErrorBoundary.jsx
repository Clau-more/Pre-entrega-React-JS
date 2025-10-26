import { Component } from "react";

export class ErrorBoundary extends Component {
constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
}

static getDerivedStateFromError(error) {
    return { hasError: true, error };
}

componentDidCatch(error, errorInfo) {
    console.error("Error capturado por ErrorBoundary:", error, errorInfo);
}

render() {
    if (this.state.hasError) {
    return (
        <div style={{ padding: "20px", color: "red" }}>
        <h2>Ocurrió un error en la aplicación</h2>
        <pre>{this.state.error?.message}</pre>
        </div>
    );
    }
    return this.props.children;
}
}
