import "../components/Welcome.css";
function Welcome() {
  return (
    <div className="welcome">
      <div className="welcome-card">

        <div className="logo">
          AB
        </div>

        <h1>Face AI Detector</h1>

        <h2>AI-Powered Human Face Segmentation</h2>

        <p>
          Detect and segment human faces with advanced
          Artificial Intelligence technology.
        </p>

        <button>
          Get Started
        </button>

        <span>
          Developed by Breouatte Abdrrahmene
        </span>

      </div>
    </div>
  );
}

export default Welcome;