import { Link } from 'react-router-dom';

export default function Navigation() {
  return (
    <>
    <h4>Finding Your Steam!</h4>
    <nav>
      <Link to="/home">Home</Link>
      <Link to="/test">Test</Link>
      {/* <Link to="/about">About Us</Link> */}
    </nav>
    </>
  );
}
