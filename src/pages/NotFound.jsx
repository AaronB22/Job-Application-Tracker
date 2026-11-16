import { Link } from "react-router-dom"
export default function NotFound() {
    return (
        <div className="empty">
            <h2>Page not found</h2>
            <p>The page you're looking for doesn't exist.</p>
            <Link to="/">Back to applications</Link>
        </div>
    )
}