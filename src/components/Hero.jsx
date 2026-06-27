import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section>
      <h1>Analyze Your Resume with AI</h1>

      <p>
        Improve your ATS score and get AI-powered suggestions.
      </p>

      <button onClick={() => navigate("/upload")}>
        Analyze Resume
      </button>
    </section>
  );
}

export default Hero;