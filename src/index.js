import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";

/* -------------------------------------------
   💫 Optional: Global App Wrappers
   - Error Boundary
   - Theme Provider (future upgrade)
   ------------------------------------------- */

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("🔥 Error in App:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          textAlign: "center",
          marginTop: "100px",
          fontFamily: "Poppins, sans-serif"
        }}>
          <h2>Something went wrong 😢</h2>
          <p>Please refresh the page.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

/* -------------------------------------------
   🌟 Optional: Smooth Fade-in Animation
   ------------------------------------------- */
const AppWrapper = () => (
  <div className="app-wrapper" style={{ animation: "fadeIn 1s ease" }}>
    <App />
  </div>
);

/* -------------------------------------------
   🚀 Render Application
   ------------------------------------------- */
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <AppWrapper />
    </ErrorBoundary>
  </React.StrictMode>
);

/* -------------------------------------------
   📊 Enable Performance Metrics (Optional)
   ------------------------------------------- */
reportWebVitals();

/* -------------------------------------------
   🎨 CSS Animation (Add this to index.css)
   ------------------------------------------- */
/*
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}
*/
