import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container section not-found">
      <h1>We couldn’t find that page</h1>
      <p>The place you’re looking for may have moved. Go back to the homepage or use the search bar.</p>
      <Link to="/" className="btn">Go to homepage</Link>
    </div>
  );
}
