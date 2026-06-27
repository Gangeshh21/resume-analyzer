import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>AI Resume Analyzer</h2>

      <Link to="/">Home</Link>
      <Link to="/upload">Upload</Link>
      <Link to="/result">Result</Link>
    </nav>
  );
}

export default Navbar;