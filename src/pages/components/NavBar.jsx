import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <nav>
      <Link to="/home">Home</Link>
      <Link to="/test">Test</Link>
      {/* <Link to="/about">About Us</Link> */}
    </nav>
  );
}
