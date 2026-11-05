import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <div>
      <h2>404 - Page Not Found</h2>

      <p className="muted">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link to="/" className="btn">
        Back to Home
      </Link>
    </div>
  )
}

export default NotFoundPage